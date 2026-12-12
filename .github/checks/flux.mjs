import { chromium, webkit } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { performance } from 'node:perf_hooks';

const out = process.env.CHECK_OUT;
if (out) mkdirSync(out, {recursive:true});
for (const engine of [chromium, webkit]) {
  const browser = await engine.launch(engine === chromium ? {args:['--enable-unsafe-swiftshader']} : {});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
    const errors = [];
    page.setDefaultTimeout(12000);
    page.on('pageerror', e => errors.push(e.message));
    const start = performance.now();
    await page.goto(new URL('../../index.html',import.meta.url).href);
    await page.waitForFunction(() => typeof Model !== 'undefined');
    console.log(engine.name(), 'load ms', Math.round(performance.now()-start));
    const trials = await page.evaluate(() => {
      const data = [];
      for (const mode of ['feed','ethylene']) for (const severity of [-100,0,100]) {
        for (const util of [50,100]) for (const w of [[1,0,0],[0,1,0],[0,0,1],[0.25,0.25,0.5]]) {
          const s = {...Model.defaults(),severity,mode,util};
          const r = Model.solve(s,w);
          const raised = {...s,prices:s.prices.map((v,i)=>i===3?v+10:v)};
          data.push({feed:r.feed,products:r.q,margin:r.margin,annual:r.annual,tons:r.tons,
            delta:Model.solve(raised,w).margin-r.margin});
        }
      }
      return data;
    });
    for (const r of trials) {
      assert.ok(r.products.every(x=>Number.isFinite(x)&&x>=0));
      assert.ok(Math.abs(r.products.reduce((a,b)=>a+b,0)-r.feed)<1e-7,'mass balance');
      assert.ok(Math.abs(r.annual-r.margin*r.tons/1e6)<1e-7,'annual margin');
      assert.ok(Math.abs(r.delta-10)<1e-7,'product price sensitivity');
    }
    console.log(trials.length,'model checks passed');
    const tap = sel => page.locator(sel).tap();
    if (await page.locator('#skipLesson').isVisible()) await tap('#skipLesson');
    for (const [width,height,index] of [[390,844,1],[844,390,2],[1366,900,0]]) {
      await page.setViewportSize({width,height});
      if (width<1050 && !await page.locator('#left').evaluate(e=>e.classList.contains('show'))) await tap('#mobL');
      const target = '#feeds button:nth-child('+(index+1)+')';
      const before = await page.locator('#margin').textContent();
      await tap(target);
      await page.waitForFunction(([selector,old])=>document.querySelector(selector).getAttribute('aria-pressed')==='true'
        && transition === null && document.querySelector('#margin').textContent !== old,[target,before]);
      const [actual,expected] = await page.evaluate(i => [
        result.margin, Model.solve({...Model.defaults(),a:i}).margin
      ],index);
      assert.ok(Math.abs(actual-expected)<1e-6,'selected feed margin');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'layout overflow');
      if(out) await page.screenshot({path:out+'/'+engine.name()+'-'+width+'.png'});
      console.log(engine.name(),width,height,await page.locator('#margin').textContent());
    }
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
}

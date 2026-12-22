import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startServer, launch } from './harness.mjs';
let server, browser, page;
before(async () => {server = await startServer(); ({browser,page}=await launch());});
after(async () => {await browser?.close();await server?.close();});

test('guide étudiant : accessible sur mobile, ressources chargées et liens utilisables sans JavaScript', async () => {
  await page.setJavaScriptEnabled(false);
  await page.setViewport({width:375,height:812});
  const errors=[];
  page.on('console', msg=>{if(msg.type()==='error') errors.push(msg.text());});
  await page.goto(server.url+'/ecouter-ses-cours/',{waitUntil:'networkidle0'});
  assert.match(await page.$eval('h1',el=>el.textContent), /écouter ses cours PDF ou PowerPoint/);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  const resources=await page.$$eval('img', imgs=>imgs.map(img=>({src:img.getAttribute('src'),alt:img.alt})));
  assert.equal(resources.length,2);
  for(const image of resources){assert.ok(image.alt.length>20);assert.equal((await fetch(server.url+image.src)).status,200);}
  const pdf = await fetch(server.url+await page.$eval('[download]',el=>el.getAttribute('href')));
  assert.equal(pdf.status,200);
  assert.equal((await pdf.text()).slice(0,5),'%PDF-');
  // Les liens de sommaire doivent atteindre une section existante.
  for(const href of await page.$$eval('.article-toc a',els=>els.map(el=>el.getAttribute('href')))) assert.ok(await page.$(href));
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.className),'article-skip');
  await page.keyboard.press('Enter');
  assert.match(page.url(),/#article$/);
  await page.click('.article-toc a[href="#emporter"]');
  assert.match(page.url(),/#emporter$/);
  await page.click('.article-button');
  assert.equal(new URL(page.url()).pathname,'/');
  assert.ok(await page.$('.machine'));
  assert.ok(await page.$('.usages a[href="/ecouter-ses-cours/"]'));
  // Retour au guide via le lien réellement publié dans le pied de page.
  await page.click('.usages a[href="/ecouter-ses-cours/"]');
  assert.equal(new URL(page.url()).pathname,'/ecouter-ses-cours/');
  assert.deepEqual(errors,[]);
});

test('guide PowerPoint : sans fichier d’exemple, liens croisés entre guides et mesure d’audience chargée', async () => {
  await page.setJavaScriptEnabled(true);
  await page.setViewport({width:375,height:812});
  const errors=[];
  page.on('console', msg=>{if(msg.type()==='error') errors.push(msg.text());});
  await page.goto(server.url+'/powerpoint-en-mp3/',{waitUntil:'networkidle0'});
  assert.match(await page.$eval('h1',el=>el.textContent), /PowerPoint de cours en MP3/);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  // Pas de fichier d'exemple pour ce guide : aucun encart de téléchargement vide.
  assert.equal(await page.$('.article-sample'),null);
  const images=await page.$$eval('img', imgs=>imgs.map(img=>({src:img.getAttribute('src'),alt:img.alt})));
  assert.equal(images.length,1);
  assert.equal((await fetch(server.url+images[0].src)).status,200);
  assert.equal(await page.$eval('meta[property="og:image"]',el=>el.content),'https://speechsynthe.si'+images[0].src);
  // Le script de mesure est chargé (le beacon Cloudflare, lui, ne part qu'en production).
  assert.ok(await page.$('script[type="module"][src^="/src/article.js"]'));
  assert.equal(await page.$('script[src*="cloudflareinsights"]'),null);
  for(const href of await page.$$eval('.article-toc a',els=>els.map(el=>el.getAttribute('href')))) assert.ok(await page.$(href));
  for(const href of await page.$$eval('.article-related a',els=>els.map(el=>el.getAttribute('href')))) assert.equal((await fetch(server.url+href)).status,200);
  await page.click('.article-related a[href="/ecouter-ses-cours/"]');
  await page.waitForSelector('.article-related a[href="/powerpoint-en-mp3/"]');
  assert.deepEqual(errors,[]);
});

test('guide PDF scanné : capture, sommaire, liens croisés et pied de page', async () => {
  await page.setJavaScriptEnabled(true);
  await page.setViewport({width:1280,height:900});
  const errors=[];
  page.on('console', msg=>{if(msg.type()==='error') errors.push(msg.text());});
  await page.goto(server.url+'/pdf-scanne-a-voix-haute/',{waitUntil:'networkidle0'});
  assert.match(await page.$eval('h1',el=>el.textContent), /PDF scanné/);
  const figure=await page.$eval('figure.narrow img',img=>({width:img.getBoundingClientRect().width,src:img.getAttribute('src')}));
  assert.ok(figure.width<=360,`capture large de ${figure.width}px`);
  assert.equal((await fetch(server.url+figure.src)).status,200);
  for(const href of await page.$$eval('.article-toc a',els=>els.map(el=>el.getAttribute('href')))) assert.ok(await page.$(href));
  for(const href of await page.$$eval('.article-related a',els=>els.map(el=>el.getAttribute('href')))) assert.equal((await fetch(server.url+href)).status,200);
  await page.goto(server.url+'/pdf-voix-haute-telephone/',{waitUntil:'networkidle0'});
  assert.ok(await page.$('.article-related a[href="/pdf-scanne-a-voix-haute/"]'));
  await page.setViewport({width:375,height:812});
  await page.goto(server.url+'/pdf-scanne-a-voix-haute/',{waitUntil:'networkidle0'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  await page.click('.article-button');
  assert.ok(await page.$('.usages a[href="/pdf-scanne-a-voix-haute/"]'));
  assert.deepEqual(errors,[]);
});

test('guide téléphone : capture étroite sur ordinateur, liens croisés et pied de page', async () => {
  await page.setJavaScriptEnabled(true);
  await page.setViewport({width:1280,height:900});
  const errors=[];
  page.on('console', msg=>{if(msg.type()==='error') errors.push(msg.text());});
  await page.goto(server.url+'/pdf-voix-haute-telephone/',{waitUntil:'networkidle0'});
  assert.match(await page.$eval('h1',el=>el.textContent), /PDF à voix haute sur son téléphone/);
  // La capture de téléphone, verticale, ne doit pas occuper toute la colonne sur ordinateur.
  const figure=await page.$eval('figure.narrow img',img=>({width:img.getBoundingClientRect().width,src:img.getAttribute('src')}));
  assert.ok(figure.width<=360,`capture large de ${figure.width}px`);
  assert.equal((await fetch(server.url+figure.src)).status,200);
  for(const href of await page.$$eval('.article-toc a',els=>els.map(el=>el.getAttribute('href')))) assert.ok(await page.$(href));
  for(const href of await page.$$eval('.article-related a',els=>els.map(el=>el.getAttribute('href')))) assert.equal((await fetch(server.url+href)).status,200);
  // Les deux autres guides renvoient vers celui-ci.
  for(const other of ['/ecouter-ses-cours/','/powerpoint-en-mp3/']){
    await page.goto(server.url+other,{waitUntil:'networkidle0'});
    assert.ok(await page.$('.article-related a[href="/pdf-voix-haute-telephone/"]'),other);
  }
  await page.setViewport({width:375,height:812});
  await page.goto(server.url+'/pdf-voix-haute-telephone/',{waitUntil:'networkidle0'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  await page.click('.article-button');
  assert.ok(await page.$('.usages a[href="/pdf-voix-haute-telephone/"]'));
  assert.deepEqual(errors,[]);
});

test('guide durée d’écoute : tableaux lisibles sur mobile, textes mesurés téléchargeables, liens croisés', async () => {
  await page.setJavaScriptEnabled(true);
  await page.setViewport({width:1280,height:900});
  const errors=[];
  page.on('console', msg=>{if(msg.type()==='error') errors.push(msg.text());});
  await page.goto(server.url+'/temps-lecture-voix-haute/',{waitUntil:'networkidle0'});
  assert.match(await page.$eval('h1',el=>el.textContent), /voix de synthèse/);
  assert.equal(await page.$eval('.article-toc h2',el=>el.textContent),'Dans cette page');
  const tables=await page.$$eval('.article-table table',els=>els.map(t=>({caption:t.caption?.textContent,cols:t.querySelectorAll('thead th').length,rows:t.querySelectorAll('tbody tr').length,rowHeads:t.querySelectorAll('tbody th[scope=row]').length})));
  assert.equal(tables.length,2);
  for(const t of tables){ assert.ok(t.caption); assert.ok(t.rows>0); assert.equal(t.rowHeads,t.rows); }
  for(const file of ['texte-mesure-duree.txt','texte-mesure-duree-chiffres.txt']) assert.equal((await fetch(server.url+'/assets/guides/'+file)).status,200);
  assert.equal(await page.$eval('.article-sample a',a=>a.getAttribute('href')),'/assets/guides/texte-mesure-duree.txt');
  for(const href of await page.$$eval('.article-toc a',els=>els.map(el=>el.getAttribute('href')))) assert.ok(await page.$(href));
  for(const href of await page.$$eval('.article-related a',els=>els.map(el=>el.getAttribute('href')))) assert.equal((await fetch(server.url+href)).status,200);
  await page.goto(server.url+'/ecouter-ses-cours/',{waitUntil:'networkidle0'});
  assert.ok(await page.$('.article-related a[href="/temps-lecture-voix-haute/"]'));
  // Sur téléphone, le tableau large défile dans son cadre sans élargir la page.
  await page.setViewport({width:360,height:740});
  await page.goto(server.url+'/temps-lecture-voix-haute/',{waitUntil:'networkidle0'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  await page.click('.article-button');
  assert.ok(await page.$('.usages a[href="/temps-lecture-voix-haute/"]'));
  assert.deepEqual(errors,[]);
});

test('guide cours en podcast : tableau comparatif lisible sur mobile, liens croisés', async () => {
  await page.setJavaScriptEnabled(true);
  await page.setViewport({width:1280,height:900});
  const errors=[];
  page.on('console', msg=>{if(msg.type()==='error') errors.push(msg.text());});
  await page.goto(server.url+'/cours-en-podcast/',{waitUntil:'networkidle0'});
  assert.match(await page.$eval('h1',el=>el.textContent), /cours en audio/);
  assert.match(await page.title(), /podcast/);
  const tables=await page.$$eval('.article-table table',els=>els.map(t=>({caption:t.caption?.textContent,cols:t.querySelectorAll('thead th').length,rows:t.querySelectorAll('tbody tr').length,rowHeads:t.querySelectorAll('tbody th[scope=row]').length})));
  assert.equal(tables.length,1);
  assert.equal(tables[0].cols,3);
  assert.equal(tables[0].rowHeads,tables[0].rows);
  for(const href of await page.$$eval('.article-toc a',els=>els.map(el=>el.getAttribute('href')))) assert.ok(await page.$(href));
  for(const href of await page.$$eval('.article-related a',els=>els.map(el=>el.getAttribute('href')))) assert.equal((await fetch(server.url+href)).status,200);
  for(const other of ['/ecouter-ses-cours/','/powerpoint-en-mp3/']){
    await page.goto(server.url+other,{waitUntil:'networkidle0'});
    assert.ok(await page.$('.article-related a[href="/cours-en-podcast/"]'),other);
  }
  await page.setViewport({width:360,height:740});
  await page.goto(server.url+'/cours-en-podcast/',{waitUntil:'networkidle0'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  await page.click('.article-button');
  assert.ok(await page.$('.usages a[href="/cours-en-podcast/"]'));
  assert.deepEqual(errors,[]);
});

test('guide texte anglais : exemples du tableau et « · EN » de la radio conformes au guide', async () => {
  await page.setJavaScriptEnabled(true);
  await page.setViewport({width:1280,height:900});
  const errors=[];
  page.on('console', msg=>{if(msg.type()==='error') errors.push(msg.text());});
  await page.goto(server.url+'/texte-anglais-voix-haute/',{waitUntil:'networkidle0'});
  assert.match(await page.$eval('h1',el=>el.textContent), /anglais à voix haute/);
  assert.match(await page.$eval('#coller',el=>el.textContent), /VOIX : JESSICA · EN · VITESSE 1\.0×/);
  for(const href of await page.$$eval('.article-toc a',els=>els.map(el=>el.getAttribute('href')))) assert.ok(await page.$(href));
  for(const href of await page.$$eval('.article-related a',els=>els.map(el=>el.getAttribute('href')))) assert.equal((await fetch(server.url+href)).status,200);
  const rows=await page.$$eval('.article-table tbody tr',trs=>trs.map(tr=>[tr.querySelector('th').textContent,tr.querySelector('td').textContent]));
  await page.goto(server.url+'/ecouter-ses-cours/',{waitUntil:'networkidle0'});
  assert.ok(await page.$('.article-related a[href="/texte-anglais-voix-haute/"]'));
  // Ce que le guide promet : le statut change pendant la frappe, avant PARLE.
  await page.goto(server.url+'/',{waitUntil:'networkidle0'});
  for(const [phrase,voice] of rows){
    await page.$eval('#screen',el=>{el.value='';el.dispatchEvent(new Event('input',{bubbles:true}));});
    await page.type('#screen',phrase);
    await page.waitForFunction((english)=>document.getElementById('status-right').textContent.includes(' · EN ')===english,{timeout:3000},voice==='Anglaise');
  }
  assert.deepEqual(errors,[]);
});

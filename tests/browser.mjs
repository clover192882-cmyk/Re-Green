import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const server=await preview({preview:{host:'127.0.0.1',port:4180,strictPort:true}})
let browser
try {
  browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
  page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text())}})
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  const key=code=>page.keyboard.press(code)
  const menu=name=>page.click('[data-do='+name+']')
  const expectText=(selector,text)=>page.locator(selector).filter({hasText:text}).waitFor()
  const qty=()=>page.locator('#bar .qty').allTextContents()
  await page.goto('http://127.0.0.1:4180/')
  await menu('settings')
  assert.equal(await page.locator('#graphics input').count(),24)
  await page.click('[name=grading]')
  const legacy=JSON.parse(await readFile(new URL('./fixtures/medvil-v1.json',import.meta.url)))
  // Seed an isolated browser profile using a snapshot made by the original build.
  await page.evaluate(data=>new Promise((resolve,reject)=>{
    const request=indexedDB.open('ReGreen')
    request.onerror=()=>reject(request.error)
    request.onsuccess=()=>{
      const tx=request.result.transaction('games','readwrite')
      tx.objectStore('games').put(data)
      tx.oncomplete=()=>{request.result.close();resolve()}
    }
  }),legacy)
  await page.reload()
  await menu('settings')
  assert.equal(await page.isChecked('[name=grading]'),false)
  await page.click('#graphics button')
  assert(await page.isChecked('[name=grading]'))
  await key('Escape')
  await menu('play')
  assert.deepEqual(await qty(),['5','5','5','6','6'])
  await key('Tab')
  await page.waitForSelector('#guide')
  const plot=async()=>{
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
    await page.mouse.click(450,360)
  }
  await plot()
  await expectText('#guide','Daisy')
  console.log('Settings and original save restored')
  await key('r')
  await key('Tab')
  await plot()
  await expectText('#plotAction','Place soil')
  for(const k of ['p','2','s','3','s'])await key(k)
  await expectText('#guide','left')
  assert.deepEqual(await qty(),['5','5','5','6','6'])
  await key('Tab')
  await key('i')
  assert.equal(await page.locator('#grid .slot').count(),100)
  const hot=page.locator('#bar .slot').first()
  const pack=page.locator('#grid .slot').first()
  await hot.dragTo(pack)
  assert.match(await hot.getAttribute('title'),/Compost/)
  await pack.dragTo(hot)
  assert.match(await hot.getAttribute('title'),/Basic soil/)
  await page.click('[title="Plastic bottle"]',{button:'right'})
  await page.click('#actions button')
  await expectText('#coins','21 coins')
  await key('i')
  console.log('Planting, swapping and recycling passed')
  // Finish the jump before approaching the bottle. Pickup range is 3D.
  await key('Space')
  await page.evaluate(async()=>{
    for(let i=0;i<45;i++)await new Promise(resolve=>requestAnimationFrame(resolve))
  })
  await page.keyboard.down('w')
  await expectText('output','Pick up litter')
  await key('c')
  await expectText('output','Shop')
  await page.keyboard.up('w')
  await key('b')
  await expectText('#balance','21 coins')
  await page.getByText('Others',{exact:true}).click()
  await page.click('#products button')
  await expectText('#balance','20 coins')
  await key('b')
  await page.click('#pause')
  await menu('home')
  await page.reload()
  await menu('play')
  await expectText('#count','1 / 40')
  assert.deepEqual(await qty(),['5','5','6','6','6'])
  assert.deepEqual(errors,[])
  console.log('Movement, collection, shop, pause and autosave passed')
} finally {
  await browser?.close()
  server.httpServer.close()
}

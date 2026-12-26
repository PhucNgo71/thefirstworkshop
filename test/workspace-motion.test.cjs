const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const js = fs.readFileSync('dist/motion.js','utf8');

function page(reduce, storage, planner=false) {
  const callbacks = {};
  const system = {matches:reduce,addEventListener:(name,fn)=>callbacks[name]=fn};
  const root = {dataset:{}};
  const toggle = {setAttribute:(name,value)=>toggle[name]=value,addEventListener:(name,fn)=>callbacks[name]=fn};
  const preview = {src:'office.svg',getAttribute:()=>preview.src,setAttribute:(_,value)=>preview.src=value};
  const document = {documentElement:root,getElementById:()=>planner?null:toggle,querySelector:()=>planner?null:preview};
  const window = {dispatchEvent(){},addEventListener:(name,fn)=>callbacks[name]=fn};
  vm.runInNewContext(js,{document,window,Event,matchMedia:()=>system,sessionStorage:storage});
  return {root,system,callbacks,toggle,preview};
}

test('Motion follows the system and a tab choice carries over to the planner',()=>{
  let choice;
  const storage = {getItem:()=>choice,setItem:(_key,v)=>choice=v,removeItem:()=>choice=null};
  const {root,system,callbacks,toggle,preview}=page(true,storage);
  assert.equal(root.dataset.motion,'off');
  assert.equal(toggle['aria-checked'],'false');
  assert.equal(preview.src,'office.svg');
  callbacks.click();
  assert.equal(toggle['aria-checked'],'true');
  assert.equal(preview.src,'office.svg#motion');
  assert.equal(page(true,storage,true).root.dataset.motion,'on');
  callbacks.click();
  assert.equal(preview.src,'office.svg');
  system.matches=false;
  callbacks.change();
  assert.equal(root.dataset.motion,'on');
  assert.equal(choice,null);
  system.matches=true;
  callbacks.change();
  assert.equal(root.dataset.motion,'off');
});

test('Motion still works with browser storage unavailable',()=>{
  const {root,callbacks}=page(false,undefined);
  assert.equal(root.dataset.motion,'on');
  callbacks.click();
  assert.equal(root.dataset.motion,'off');
});

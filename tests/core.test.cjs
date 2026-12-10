const {test}=require('node:test');const assert=require('node:assert/strict');const {initial,act}=require('../app/core.js');
const opened=()=>act(initial(),'帮主','publish');
const submitted=()=>act(opened(),'成员青禾','submit',{name:'青禾',text:'一起看过汴京的雪',consent:true});
test('权限与空任务校验',()=>{assert.throws(()=>act(initial(),'成员青禾','publish'));assert.throws(()=>act(initial(),'帮主','save',{title:' ',description:'a'}));});
test('授权与空投稿校验',()=>{assert.throws(()=>act(opened(),'成员青禾','submit',{name:'青禾',text:'hello'}));assert.throws(()=>act(opened(),'成员青禾','submit',{name:'青禾',consent:true}));});
test('截止后拒绝投稿，无审核素材不可生成',()=>{const s=act(opened(),'帮主','close');assert.throws(()=>act(s,'成员青禾','submit',{name:'a',text:'b',consent:true}));assert.throws(()=>act(s,'帮主','generate'));});
test('完整闭环及撤回使草稿和归档失效',()=>{let s=submitted();const id=s.materials[0].id;s=act(s,'帮主','review',{id,status:'通过'});s=act(s,'帮主','close');s=act(s,'帮主','generate');assert.equal(s.draft[0].id,id);assert.throws(()=>act(s,'帮主','archive',{confirm:false}));s=act(s,'帮主','archive',{confirm:true});assert.deepEqual(s.archive.credits,['青禾']);assert.throws(()=>act(s,'成员听雨','withdraw',{id}));s=act(s,'成员青禾','withdraw',{id});assert.equal(s.draft,null);assert.equal(s.archive,null);});
test('过期任务拒绝投稿',()=>{let s=opened();s.task.deadline='2020-01-01T00:00';assert.throws(()=>act(s,'成员青禾','submit',{name:'a',text:'b',consent:true}));});

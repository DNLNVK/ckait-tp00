import test from "node:test";
import assert from "node:assert/strict";
import {decimal,metres,rectangle,cuboid,withReserve,format} from "./core.mjs";
test("strict Czech decimal",()=>{assert.equal(decimal("2,45"),2.45);for(const v of ["2.45","-2","1e3","1 000","","2,","NaN","0","2,3,4"])assert.throws(()=>decimal(v));assert.equal(decimal("0",{allowZero:true}),0);assert.throws(()=>decimal("2,5",{integer:true}));});
test("length units",()=>{assert.equal(metres("250","mm"),0.25);assert.equal(metres("25","cm"),0.25);assert.equal(metres("0,25","m"),0.25);assert.throws(()=>metres("2","km"));});
test("rectangle and cuboid",()=>{assert.deepEqual(rectangle(12,8),{area:96,perimeter:40});assert.deepEqual(cuboid(12,8,0.25),{volume:24,surface:202});assert.throws(()=>cuboid(-1,2,3));assert.throws(()=>rectangle(Number.MAX_VALUE,2));});
test("reserve and formatting",()=>{assert.equal(withReserve(24,0),24);assert.equal(withReserve(24,10),26.400000000000002);assert.throws(()=>withReserve(24,-1));assert.equal(format(2.45),"2,45");assert.notEqual(format(1e-8),"0");});

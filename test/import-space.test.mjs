import test from 'node:test';
import assert from 'node:assert/strict';
import '../web/js/core.js';
const C = globalThis.MJZ.core;
test('space-numbered questions and screenshot answer and explanation', () => {
 const cards = C.parseImport('04 【S】 幻听\n患者听到声音属于：\nA. 命令性幻听\nB. 功能性幻觉\nC. 反射性幻觉\nD. 评论性幻听\n答案 | D\n解析/易错 | 声音在评论患者的行为。\n05 另一题\nA选项一\nB选项二\nC选项三').cards;
 assert.equal(cards.length, 2);
 assert.equal(cards[0].term, '【S】 幻听\n患者听到声音属于:');
 assert.deepEqual(cards[0].answers, ['D']);
 assert.equal(cards[0].explanation, '声音在评论患者的行为。');
 assert.equal(cards[1].term, '另一题');
 assert.deepEqual(cards[1].options.map(o => o.text), ['选项一', '选项二', '选项三']);
 assert.deepEqual(cards[1].answers, []);
});
test('numeric continuation inside an option remains option text', () => {
 const q = C.parseImport('1.题\nA.数值\n20 mg 每日一次\nB.其他').cards[0];
 assert.equal(q.options[0].text, '数值\n20 mg 每日一次');
});
test('D in option text is not a label, on separate lines or the same line', () => {
 const stem = '框架球镜为−10.00 D,镜眼距为12 mm,换算至角膜平面的理论屈光度最接近多少? ()';
 const units = ['−11.36 D', '−10.00 D', '−8.93 D', '−8.00 D'];
 const labels = ['A', 'B', 'C', 'D'];
 for (const value of ['D', 'X']) {
  const options = units.map((text, i) => ({label: labels[i], text: text.replace(' D', ' ' + value)}));
  for (const separator of ['\n', ' ']) {
   const lines = options.map(({label,text}) => label + '.' + text).join(separator);
   const q = C.parseImport('9.' + stem + '\n' + lines + '\n答案：C').cards[0];
   assert.deepEqual(q.options, options);
   assert.equal(q.term, stem);
   assert.deepEqual(q.answers, ['C']);
  }
 }
});

test('labels inside stem or option continuation stay in the text', () => {
 const q = C.parseImport('1.题干\n正文含 D 和 A.记号\nA.第一项\n续行里有 D 和 B.记号\nB 第二项\nC\n答案：B').cards[0];
 assert.equal(q.term, '题干\n正文含 D 和 A.记号');
 assert.deepEqual(q.options.map(o => o.text), ['第一项\n续行里有 D 和 B.记号', '第二项', '']);
 assert.deepEqual(q.answers, ['B']);
});

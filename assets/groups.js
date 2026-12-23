(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NavGroups=api})(typeof globalThis==='object'?globalThis:this,function(){
const has=(r,c)=>(r.categories||[]).includes(c), any=(r,cs)=>cs.some(c=>has(r,c)), id=(r,rx)=>rx.test(r.id), text=r=>[r.name,r.description,...(r.keywords||[])].filter(Boolean).join(' ');
const rules={
'购物':[['综合购物',r=>id(r,/^(amazon|walmart|target|ebay|shop-(temu|macys|kohls|nordstrom|tjmaxx|ross)|main-(aliexpress|facebookmarketplace))$/)],['超市食品',r=>has(r,'超市食品')||id(r,/^(costco|hmart|ranch|weee|shop-(samsclub|bjs|yamibuy)|main-weee)$/)],['中国电商',r=>id(r,/^shop-(淘宝|天猫|京东|拼多多|1688|唯品会)/)],['服装鞋包',r=>id(r,/^shop-(shein|nike|adidas|zara|hm|uniqlo|coach|lululemon)$/)],['美妆药房',r=>id(r,/^(cvs|walgreens|shop-(sephora|ultabeauty|estéelauder|lancôme))$/)],['数码电器',r=>id(r,/^(bestbuy|shop-(apple|samsung|newegg|bh))$/)],['家居建材',r=>id(r,/^(homedepot|shop-(lowes|ikea|wayfair))$/)]],
'APP':[['社交通讯',r=>has(r,'社交通讯')],['交通旅游',r=>any(r,['地图出行','旅行住宿'])],['购物餐饮',r=>any(r,['购物零售','外卖餐饮'])],['银行支付',r=>any(r,['银行支付','支付汇款'])],['办公工具',r=>any(r,['工作办公','工具翻译'])],['生活服务',r=>any(r,['生活服务','工作求职','房屋租售','视频媒体'])]],
'AI':[['通用AI',r=>has(r,'通用 AI')],['搜索翻译',r=>any(r,['AI 搜索','AI 翻译'])],['写作办公',r=>any(r,['AI 写作 / 办公','AI 学习 / 研究'])],['编程开发',r=>has(r,'AI 编程')],['图片设计',r=>has(r,'AI 图片')],['视频音频',r=>any(r,['AI 视频','AI 音频 / 音乐'])]],
'银行金融':[['美国银行',r=>id(r,/^bank-(chase|bankofamerica|wellsfargo|citi|capitalone|usbank|pnc|tdbank)$/)],['华人银行',r=>id(r,/^bank-(中国银行|华美银行|国泰银行)$/)],['信用卡',r=>id(r,/^bank-(americanexpress|discover|chasecards|capitalonecards)$/)],['支付汇款',r=>id(r,/^(bank-(zelle|paypal|venmo|wise|cashapp)|main-(wise|paypal))$/)],['投资理财',r=>id(r,/^bank-(fidelity|charlesschwab|vanguard|robinhood)$/)],['信用查询',r=>id(r,/^bank-(annualcreditreport|experian|equifax|transunion|creditkarma)$/)]],
'DMV':[['美国东北部',r=>/^(New York|Pennsylvania|New Jersey|Massachusetts|Connecticut|Maine|New Hampshire|Rhode Island|Vermont)$/.test(r.state)],['美国南部',r=>/^(Florida|Texas|Georgia|Maryland|North Carolina|South Carolina|District of Columbia|Alabama|Arkansas|Delaware|Kentucky|Louisiana|Mississippi|Virginia|West Virginia|Oklahoma)$/.test(r.state)||/田纳西/.test(r.name)],['美国中西部',r=>/^(Ohio|Michigan|Wisconsin|Minnesota|Indiana|Iowa|Kansas|Missouri|Nebraska|North Dakota|South Dakota)$/.test(r.state)||/伊利诺伊/.test(r.name)],['美国西部',r=>/^(California|Washington|Oregon|Colorado|Arizona|Nevada|Alaska|Hawaii|Idaho|Montana|New Mexico|Utah|Wyoming)$/.test(r.state)]],
'地址':[['景点',r=>has(r,'景点')||r.type==='景点'&&!r.address],['购物',r=>has(r,'购物')],['品牌店',r=>has(r,'品牌店')],['实用',r=>has(r,'实用')]],
'商家':[['超市',r=>has(r,'超市')],['品牌门店',r=>has(r,'品牌店')],['购物商场',r=>has(r,'购物')],['餐饮',r=>has(r,'餐饮')],['生活服务',r=>has(r,'实用')||has(r,'生活服务')]],
'工具':[['工具平台',r=>['tools','box'].includes(r.id)],['驾照英语',r=>has(r,'驾照英语')],['计算换算',r=>has(r,'计算换算')||/计算|换算/.test(text(r))],['转换生成',r=>has(r,'转换生成')],['生活工具',r=>has(r,'生活工具')||/生活|纽约景点地址/.test(text(r))],['语言翻译',r=>/翻译|translate/i.test(text(r))],['办公工具',r=>/办公|文档/.test(text(r))]],
'通讯':[['家庭宽带',r=>has(r,'家庭宽带')],['手机运营商',r=>true]],
'视频':[['视频平台',r=>id(r,/^main-(youtube|tiktok|b站|今日头条)$/)],['影视',r=>id(r,/^main-(netflix|disney|hulu|红果短剧)$/)],['电视直播',r=>/直播|电视/.test(text(r))],['音乐娱乐',r=>/音乐/.test(text(r))]],
'社交':[['即时通讯',r=>id(r,/^main-(微信网页版|whatsapp)$/)],['社交平台',r=>id(r,/^main-(facebook|instagram|小红书|x|linkedin|微博)$/)],['社区论坛',r=>id(r,/^main-reddit$/)]],
'生活服务':[['交通出行',r=>/巴士|铁路|航班|收费|交通/.test(text(r))],['快递邮寄',r=>/邮政|包裹|寄件/.test(text(r))],['住房',r=>/租房|买房/.test(text(r))],['商家与优惠',r=>/商家|团购|外卖/.test(text(r))],['保险',r=>/保险/.test(text(r))]],
'政府办事':[['DMV官网',r=>Boolean(r.state)||/DMV/.test(r.name)],['移民领事',r=>/移民|领事|国务院|海关/.test(text(r))],['税务社保',r=>/税|社保|社会安全|社安卡|\bSSA\b|Social Security/i.test(text(r))],['公共服务',r=>true]],
'其它':[['邮箱',r=>/邮箱|Outlook/.test(text(r))],['搜索与知识',r=>/搜索|知乎|百度/.test(text(r))],['新闻娱乐',r=>/日报|游戏/.test(text(r))]]
};
const general=[['常用APP',r=>r.type==='APP'],['地址导航',r=>Boolean(r.address||r.map_query)||r.type==='景点'],['DMV官网',r=>Boolean(r.state)],['购物导航',r=>has(r,'购物')],['AI工具',r=>has(r,'AI')],['银行金融',r=>has(r,'银行金融')],['政府办事',r=>has(r,'政府办事')||r.type==='机构'],['生活商家',r=>r.type==='商家'],['实用工具',r=>r.type==='工具'],['通讯网络',r=>has(r,'通讯')],['视频娱乐',r=>has(r,'视频')],['社交媒体',r=>has(r,'社交')],['生活服务',r=>has(r,'生活服务')],['热门',r=>has(r,'热门')]];
function isWebsite(r){return ['网站','机构'].includes(r.type)&&!r.address&&!r.map_query}
function key(mode,type,category){if(mode==='dmv')return 'DMV';if(mode==='address')return '地址';if(type==='APP')return 'APP';if(type==='商家')return '商家';if(type==='工具')return '工具';return rules[category]?category:'全部'}
function classify(r,k){return (rules[k]||general).find(x=>x[1](r))?.[0]||'其它'}
function groups(rows,k){const buckets=new Map();for(const r of rows){const label=classify(r,k);if(!buckets.has(label))buckets.set(label,[]);buckets.get(label).push(r)}const order=[...(rules[k]||general).map(x=>x[0]),'其它'];return [...new Set(order)].filter(x=>buckets.has(x)).map(x=>({name:x,rows:buckets.get(x)}))}
function filter(rows,k,sub){if(!sub||sub==='全部')return rows;return rows.filter(r=>classify(r,k)===sub||has(r,sub))}
function matchesSub(r,k,sub){return !sub||sub==='全部'||classify(r,k)===sub||has(r,sub)}
function matches(r,k,sub,place){return(!place||place==='全部'||has(r,place))&&matchesSub(r,k,sub)}
function matchesType(r,type){if(!type||type==='全部')return true;if(type==='网站')return isWebsite(r);if(type==='景点')return Boolean(r.address||r.map_query)||r.type==='景点'||(r.type==='商家'&&r.region!=='全国');return r.type===type}
return {key,classify,groups,filter,isWebsite,matchesType,matches,matchesSub};
});

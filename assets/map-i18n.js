(function(){
const pairs={
'把地理實體移到世界各地，重新看見面積、尺度與投影。':['Move geographic shapes around the world and discover area, scale and projection.','地理の形を世界に移して、面積・尺度・図法を見直しましょう。'],
'比較者':['Compare','比較対象'],'地圖模式':['Map mode','地図モード'],'麥卡托':['Mercator','メルカトル'],'距離模式':['Distance','距離モード'],'回到原位':['Return to origin','元の位置へ'],'旋轉':['Rotation','回転'],'回正北':['Reset rotation','北を上に戻す'],
'試試看':['Try it','試してみよう'],'這一版在做什麼？':['About this version','このバージョンについて'],'TRUE AREA / 真實面積':['TRUE AREA','実面積'],'比較對象不限國家。':['Compare more than countries.','国以外も比較できます。'],'國家、行政區、島嶼與地理區域都可成為「地理實體」。':['Countries, administrative areas, islands and regions can all be compared.','国、行政区、島、地域を比較できます。'],
'數字與畫面分開看。':['Read numbers and appearance separately.','数値と見た目を分けて考えましょう。'],'km² 與倍數是固定的量化資料；地圖外觀則會受投影影響。':['Area is a fixed measurement; the map’s appearance depends on projection.','面積は一定ですが、地図の見た目は図法によって変わります。'],
'先探索，再精確化。':['Explore with care.','探索と精度について。'],'V0.001 先驗證互動與教學流程；正式資料將改採可追溯來源的權威邊界資料。':['Boundaries are for educational exploration, not legal or surveying use.','境界は教育用であり、法的利用や精密測量には適しません。'],
'TRUE AREA / 真實面積':['TRUE AREA','実面積'],'看懂這張圖':['Understanding the map','地図の見方'],'目前錨點':['Current anchor','現在の基準点'],'最近的重要城市':['Nearby major cities','近くの主な都市'],
'拖曳比較者移動；空白處可平移。手機單指拖曳，雙指縮放與旋轉比較者。':['Drag the outline to move it; drag elsewhere to pan. On mobile, use one finger to drag and two to zoom and rotate.','輪郭をドラッグして移動し、空白をドラッグして地図を移動します。スマートフォンでは１本指で移動、２本指で拡大・回転します。'],
'距離圈以比較者錨點為中心，代表其到各地的真實地表距離；投影中心可與比較者分離，因此輪廓會隨所在位置產生投影變化。':['Rings show surface distance from the comparison anchor. The projection center can differ, so the shape changes with position.','距離円は比較対象の基準点からの地表距離を示します。投影中心と異なる位置では形が変化します。'],
'半透明比較者以地表公尺尺度置入；麥卡托模式會隨緯度放大輪廓，原位置的行政地圖保持不變。':['The overlay represents ground scale. Mercator enlarges it with latitude; the original map remains in place.','輪郭は地表の尺度に基づきます。メルカトル図法では緯度により拡大し、元の地図はそのまま残ります。'],
'距離圈與城市距離以比較者錨點計算；方位等距投影只保證投影中心到各地的距離與方向。':['Rings and city distances are measured from the anchor. Azimuthal equidistant projection preserves distances and directions from its projection center only.','距離円と都市までの距離は基準点から計算します。正距方位図法で距離と方位が保たれるのは投影中心からのみです。'],
'麥卡托方便判讀方向，卻會讓高緯度地區在畫面上顯得較大；半透明比較者也會遵循同一投影規則。':['Mercator preserves local angles but enlarges high latitudes; the overlay follows the same projection.','メルカトル図法は局所的な角度を保ちますが、高緯度を大きく表示します。輪郭も同じ図法に従います。'],
'無法載入底圖資料。':['Unable to load map data.','地図データを読み込めません。'],'載入公開行政界底圖…':['Loading map data…','地図データを読み込み中…'],
'臺灣':['Taiwan','台湾'],'日本':['Japan','日本'],'九州':['Kyushu','九州'],'四國島':['Shikoku','四国'],'福建省':['Fujian','福建省'],
'國家／地區':['Country / region','国・地域'],'島嶼':['Island','島'],'行政區':['Administrative region','行政区']
};
const raw=new WeakMap();let busy=false;
function translated(s,lang){if(lang==='zh')return s;let i=lang==='en'?0:1;if(pairs[s])return pairs[s][i];let v=s;v=v.replace('正在移動：',lang==='en'?'Moving: ':'移動中：').replace('目前錨點',lang==='en'?'Current anchor':'現在の基準点').replace('最近的重要城市',lang==='en'?'Nearby major cities':'近くの主な都市').replace('南北約',lang==='en'?'North–south approx.':'南北約').replace('旋轉 ',lang==='en'?'Rotation ':'回転 ');for(const k of ['臺灣','日本','九州','四國島','福建省','國家／地區','島嶼','行政區'])v=v.replace(k,pairs[k][i]);return v}
function apply(){if(busy)return;busy=true;const lang=window.P133Language.get();const aria=lang==='en'?['Comparison controls','Select region','Map projection','Rotation angle','Interactive world map']:lang==='ja'?['比較操作','地域を選択','地図の図法','回転角度','インタラクティブ世界地図']:['比較控制項','選擇比較者','地圖投影模式','旋轉角度','互動式世界地圖'];['.control-panel','#entity-a','.projection-control','#rotation','#map'].forEach((s,i)=>document.querySelector(s)?.setAttribute('aria-label',aria[i]));for(const root of document.querySelectorAll('.title-row,.control-panel,.map-heading,.map-note,.eyebrow,#facts,#teaching-note,.examples,.method,#map-svg')){const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){let s=raw.get(n);if(s===undefined){s=n.nodeValue;raw.set(n,s)}let out=translated(s.trim(),lang);if(out!==s.trim()){const replacement=s.replace(s.trim(),out);if(n.nodeValue!==replacement)n.nodeValue=replacement}else if(n.nodeValue!==s)n.nodeValue=s;}}
busy=false}
window.addEventListener('p133-language',apply);new MutationObserver(()=>apply()).observe(document.body,{childList:true,subtree:true});apply();
})();

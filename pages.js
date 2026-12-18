(() => { 'use strict'
const images = {
  "images/52934": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/58847": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/49448": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/57660": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/58637": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/59133": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/63031": [
    128,
    240,
    384,
    600,
    1080
  ],
  "images/59434": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/59402": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/58929": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/59139": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/55235": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/59058": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/57606": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/53322": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/57233": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/67618": [
    128,
    240,
    384,
    600,
    1000
  ],
  "images/65393": [
    128,
    240,
    384,
    600,
    1080
  ],
  "images/58991": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/57578": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/58788": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/54284": [
    128,
    240,
    384,
    600,
    1080
  ],
  "images/58879": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/54505": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/53772": [
    128,
    240,
    384,
    600,
    1044
  ],
  "images/56958": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/56712": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/44588": [
    128,
    240,
    384,
    600,
    1080
  ],
  "images/59278": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/65458": [
    128,
    240,
    384,
    600,
    1080
  ],
  "images/58647": [
    128,
    240,
    384,
    600,
    640
  ],
  "images/56974": [
    128,
    240,
    384,
    600,
    640
  ],
  "banners/drill": [
    640,
    960,
    1280,
    1680,
    2117
  ],
  "banners/drillMobile": [
    400,
    640,
    800,
    960,
    1200,
    1440,
    1672
  ],
  "banners/level": [
    640,
    960,
    1280,
    1680,
    2115
  ],
  "banners/levelMobile": [
    400,
    640,
    800,
    960,
    1200,
    1440,
    1672
  ],
  "banners/saw": [
    640,
    960,
    1280,
    1680,
    2117
  ],
  "banners/sawMobile": [
    400,
    640,
    800,
    960,
    1200,
    1440,
    1672
  ]
}
const escape = function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};

const views = {"catalog":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ;  const scope=section?'section='+section.slug:group?'group='+group.slug:promo?'promo=1':q?'q='+encodeURIComponent(q):'' 
    ; __append("\n<h1>")
    ; __append(escapeFn( title ))
    ; __append(" <span class=\"amount\">")
    ; __append(escapeFn( list.length ))
    ; __append("</span></h1>\n<div class=\"catalog-layout\">\n  <aside class=\"filter-box\" id=\"filters\">\n    <div class=\"section-top\"><h2>Фильтры</h2><button data-close aria-label=\"Закрыть фильтры\">")
    ; __append( icon('x') )
    ; __append("</button></div>\n    <div class=\"category-links\">\n      <h3>Категории</h3>\n      ")
    ;  if(group){ 
    ; __append("\n        <a href=\"/catalog\">")
    ; __append( icon('chevron-left') )
    ; __append(" Все категории</a>\n        <a href=\"/catalog?group=")
    ; __append(escapeFn( group.slug ))
    ; __append("\" class=\"parent\">")
    ; __append(escapeFn( group.name ))
    ; __append("</a>\n        ")
    ;  for(const s of group.sections){ 
    ; __append("<a class=\"")
    ; __append(escapeFn( section===s?'chosen':'' ))
    ; __append("\" href=\"/catalog?section=")
    ; __append(escapeFn( s.slug ))
    ; __append("\">")
    ; __append(escapeFn( s.name ))
    ; __append("</a>")
    ;  } 
    ; __append("\n      ")
    ;  }else{ 
    ; __append("\n        ")
    ;  for(const g of groups){ 
    ; __append("<a href=\"/catalog?group=")
    ; __append(escapeFn( g.slug ))
    ; __append("\">")
    ; __append(escapeFn( g.name ))
    ; __append( icon('chevron-right') )
    ; __append("</a>")
    ;  } 
    ; __append("\n      ")
    ;  } 
    ; __append("\n    </div>\n    <form id=\"filters-form\" action=\"/catalog\">\n      ")
    ;  for(const [key,value] of Object.entries({q,group:group?.slug,section:section?.slug,promo:promo?'1':''})){if(value){ 
    ; __append("\n        <input type=\"hidden\" name=\"")
    ; __append(escapeFn( key ))
    ; __append("\" value=\"")
    ; __append(escapeFn( value ))
    ; __append("\">\n      ")
    ;  }} 
    ; __append("\n      <fieldset>\n        <legend>Цена, BYN</legend>\n        <div class=\"price-fields\">\n          <input type=\"number\" step=\".01\" min=\"0\" max=\"9999999\" aria-label=\"От\" placeholder=\"От\" name=\"min\" value=\"")
    ; __append(escapeFn( min ))
    ; __append("\">\n          <input type=\"number\" step=\".01\" min=\"0\" max=\"9999999\" aria-label=\"До\" placeholder=\"До\" name=\"max\" value=\"")
    ; __append(escapeFn( max ))
    ; __append("\">\n        </div>\n        <label><input type=\"checkbox\" name=\"stock\" value=\"1\" ")
    ; __append(escapeFn( stock?'checked':'' ))
    ; __append(">В наличии</label>\n      </fieldset>\n      ")
    ;  if(brands.length){ 
    ; __append("\n        <fieldset><legend>Бренд</legend>\n          <div class=\"brand-list\">\n            ")
    ;  for(const b of brands){ 
    ; __append("<label><input type=\"checkbox\" name=\"brand\" value=\"")
    ; __append(escapeFn( b ))
    ; __append("\" ")
    ; __append(escapeFn( brand.includes(b)?'checked':'' ))
    ; __append(">")
    ; __append(escapeFn( b ))
    ; __append("</label>")
    ;  } 
    ; __append("\n          </div>\n        </fieldset>\n      ")
    ;  } 
    ; __append("\n      <button class=\"btn primary\">Применить</button>\n      <a class=\"btn\" href=\"/catalog?")
    ; __append(escapeFn( scope ))
    ; __append("\">Сбросить фильтры</a>\n    </form>\n  </aside>\n  <div class=\"results\">\n    <div class=\"sort-row\">\n      <button class=\"btn filter-toggle\" data-filters>")
    ; __append( icon('sliders-horizontal') )
    ; __append("Фильтры</button>\n      <label>")
    ; __append( icon('arrow-up-down') )
    ; __append("<select name=\"sort\" aria-label=\"Сортировка\" form=\"filters-form\">\n        ")
    ;  for(const [val,text] of Object.entries({popular:'Сначала рекомендуемые',asc:'Сначала дешевле',desc:'Сначала дороже',name:'По названию'})){ 
    ; __append("\n        <option value=\"")
    ; __append(escapeFn( val ))
    ; __append("\" ")
    ; __append(escapeFn( val===sort?'selected':'' ))
    ; __append(">")
    ; __append(escapeFn( text ))
    ; __append("</option>\n        ")
    ;  } 
    ; __append("\n      </select></label>\n    </div>\n    ")
    ;  if(group&&group.sections.length>1){ 
    ; __append("\n      <nav class=\"subcats\"><a class=\"")
    ; __append(escapeFn( !section?'chosen':'' ))
    ; __append("\" href=\"/catalog?group=")
    ; __append(escapeFn( group.slug ))
    ; __append("\">Все</a>\n        ")
    ;  for(const s of group.sections){ 
    ; __append("<a class=\"")
    ; __append(escapeFn( section===s?'chosen':'' ))
    ; __append("\" href=\"/catalog?section=")
    ; __append(escapeFn( s.slug ))
    ; __append("\">")
    ; __append(escapeFn( s.name ))
    ; __append("</a>")
    ;  } 
    ; __append("\n      </nav>\n    ")
    ;  } 
    ; __append("\n    ")
    ;  if(list.length){ 
    ; __append("\n      <div class=\"grid\">")
    ;  for(const p of list){ 
    ; __append( include('../parts/card',{p}) )
    ;  } 
    ; __append("</div>\n    ")
    ;  }else{ 
    ; __append("\n      ")
    ; __append( include('../parts/empty',{symbol:'search',heading:'Ничего не нашли',message:'Попробуйте другие слова или измените фильтры.'}) )
    ; __append("\n    ")
    ;  } 
    ; __append("\n  </div>\n</div>\n")
  return __output;
},
"cart":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("<h1>")
    ; __append(escapeFn( title ))
    ; __append("</h1>\n")
    ;  if(cart.length){ 
    ; __append("\n  <div class=\"cart-layout\">\n    <section class=\"cart-list\" aria-label=\"Товары в корзине\">\n    ")
    ;  for(const {p,qty} of cart){ 
    ; __append("\n      <article class=\"cart-line\" data-id=\"")
    ; __append(escapeFn( p.id ))
    ; __append("\" data-price=\"")
    ; __append(escapeFn( Math.round(p.price*100) ))
    ; __append("\">\n        <a class=\"cart-pic\" href=\"/product/")
    ; __append(escapeFn( p.id ))
    ; __append("\"><img src=\"")
    ; __append(escapeFn( media(p.id,120).src ))
    ; __append("\" srcset=\"")
    ; __append(escapeFn( media(p.id).srcset ))
    ; __append("\" sizes=\"110px\" alt=\"")
    ; __append(escapeFn( p.title ))
    ; __append("\"></a>\n        <div>\n          <h3><a href=\"/product/")
    ; __append(escapeFn( p.id ))
    ; __append("\">")
    ; __append(escapeFn( p.title ))
    ; __append("</a></h3>\n          <p>")
    ; __append(escapeFn( money(p.price) ))
    ; __append(" BYN за шт.</p>\n          <button class=\"remove\" data-remove>")
    ; __append( icon('trash-2') )
    ; __append("Удалить</button>\n        </div>\n        <div class=\"stepper\">\n          <button data-qty=\"-1\" aria-label=\"Меньше\" ")
    ; __append(escapeFn( qty<=1?'disabled':'' ))
    ; __append(">")
    ; __append( icon('minus') )
    ; __append("</button>\n          <span>")
    ; __append(escapeFn( qty ))
    ; __append("</span>\n          <button data-qty=\"1\" aria-label=\"Больше\" ")
    ; __append(escapeFn( qty>=99?'disabled':'' ))
    ; __append(">")
    ; __append( icon('plus') )
    ; __append("</button>\n        </div>\n        <strong class=\"line-total\">")
    ; __append(escapeFn( money(p.price*qty) ))
    ; __append(" BYN</strong>\n      </article>\n    ")
    ;  } 
    ; __append("\n    </section>\n    <aside class=\"summary stack\">\n      <div><h2>Итого</h2><strong class=\"price\" id=\"total\">")
    ; __append(escapeFn( money(total) ))
    ; __append(" BYN</strong></div>\n      <p>Стоимость доставки уточнит менеджер.</p>\n      <a class=\"btn primary\" href=\"/checkout\">Оформить заказ ")
    ; __append( icon('arrow-right') )
    ; __append("</a>\n      <a class=\"more\" href=\"/catalog\">Продолжить покупки</a>\n    </aside>\n  </div>\n")
    ;  }else{ 
    ; __append( include('../parts/empty',{symbol:'shopping-cart',heading:'Корзина пуста',message:'Выберите товары в каталоге и добавьте их в корзину.'}) )
    ;  } 
    ; __append("\n")
  return __output;
},
"checkout":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("<h1>")
    ; __append(escapeFn( title ))
    ; __append("</h1>\n")
    ;  if(cart.length){ 
    ; __append("\n  <div class=\"cart-layout\" id=\"checkout-layout\">\n    <form method=\"dialog\" autocomplete=\"off\" data-request=\"orders\" class=\"stack checkout-form\">\n      <h2>Контактные данные</h2>\n      ")
    ; __append( include('../parts/contact-fields') )
    ; __append("\n      <h2>Получение заказа</h2>\n      <label class=\"choice\"><input type=\"radio\" name=\"delivery\" value=\"discuss\" checked>Согласовать с менеджером</label>\n      <label class=\"choice\"><input type=\"radio\" name=\"delivery\" value=\"delivery\">Доставка по адресу</label>\n      <label hidden id=\"address\">Адрес доставки<input name=\"address\" maxlength=\"250\" minlength=\"5\" autocomplete=\"off\" placeholder=\"Город, улица, дом, квартира\"></label>\n      <label>Комментарий к заказу<textarea name=\"comment\" rows=\"3\" maxlength=\"500\" placeholder=\"Необязательно\"></textarea></label>\n      <button class=\"btn primary\">Подтвердить заказ</button>\n    </form>\n    <aside class=\"summary stack\">\n      <h2>Ваш заказ</h2>\n      ")
    ;  for(const {p,qty} of cart){ 
    ; __append("\n      <div class=\"checkout-item\" data-id=\"")
    ; __append(escapeFn( p.id ))
    ; __append("\" data-n=\"")
    ; __append(escapeFn( qty ))
    ; __append("\"><a href=\"/product/")
    ; __append(escapeFn( p.id ))
    ; __append("\">")
    ; __append(escapeFn( p.title ))
    ; __append(" × ")
    ; __append(escapeFn( qty ))
    ; __append("</a><strong>")
    ; __append(escapeFn( money(p.price*qty) ))
    ; __append(" BYN</strong></div>\n      ")
    ;  } 
    ; __append("\n      <hr>\n      <div><strong>Итого без доставки</strong><strong>")
    ; __append(escapeFn( money(total) ))
    ; __append(" BYN</strong></div>\n      <a class=\"more\" href=\"/cart\">Изменить заказ</a>\n    </aside>\n  </div>\n  <div id=\"receipt\" class=\"empty\" hidden>")
    ; __append( icon('circle-check') )
    ; __append("<h2></h2><p>Заказ сохранён локально. Данные не отправлены в магазин.</p><a class=\"btn primary\" href=\"/profile\">Мои заказы</a></div>\n")
    ;  }else{ 
    ; __append( include('../parts/empty',{symbol:'shopping-cart',heading:'Корзина пуста',message:'Перед оформлением добавьте товары в корзину.'}) )
    ;  } 
    ; __append("\n")
  return __output;
},
"favorites":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("<h1>")
    ; __append(escapeFn( title ))
    ; __append("</h1>\n")
    ;  if(list.length){ 
    ; __append("\n  <div class=\"grid\">")
    ;  for(const p of list){ 
    ; __append( include('../parts/card',{p}) )
    ;  } 
    ; __append("</div>\n")
    ;  }else{ 
    ; __append("\n  ")
    ; __append( include('../parts/empty',{symbol:'heart',heading:'Здесь пока пусто',message:'Нажмите на сердечко в карточке товара, чтобы сохранить его.'}) )
    ; __append("\n")
    ;  } 
    ; __append("\n")
  return __output;
},
"compare":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("<h1>")
    ; __append(escapeFn( title ))
    ; __append("</h1>\n")
    ;  if(list.length){ 
    ; __append("\n  <div class=\"comparison\">\n    ")
    ;  for(const p of list){ 
    ; __append("\n      <div class=\"compare-col\">\n        ")
    ; __append( include('../parts/card',{p}) )
    ; __append("\n        <dl>\n          ")
    ;  for(const [name,value] of [['Производитель',p.brand],['Артикул',p.sku],['Категория',groupOf(p).name],['Характеристики и комплект',p.name]]){ 
    ; __append("\n            <dt>")
    ; __append(escapeFn( name ))
    ; __append("</dt><dd>")
    ; __append(escapeFn( value ))
    ; __append("</dd>\n          ")
    ;  } 
    ; __append("\n        </dl>\n        <button class=\"remove\" data-toggle=\"compare\" data-id=\"")
    ; __append(escapeFn( p.id ))
    ; __append("\">")
    ; __append( icon('x') )
    ; __append("Убрать из сравнения</button>\n      </div>\n    ")
    ;  } 
    ; __append("\n    <a class=\"compare-add\" href=\"/catalog\">")
    ; __append( icon('plus') )
    ; __append("Добавить товар</a>\n  </div>\n")
    ;  }else{ 
    ; __append("\n  ")
    ; __append( include('../parts/empty',{symbol:'chart-no-axes-column',heading:'Что хотите сравнить?',message:'Нажмите на значок с тремя столбиками рядом с нужными товарами.'}) )
    ; __append("\n")
    ;  } 
    ; __append("\n")
  return __output;
},
"suggest":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ;  if(count){ 
    ; __append("\n  <strong>")
    ; __append(escapeFn( q?'Найденные товары':'Популярные товары' ))
    ; __append("</strong>\n  ")
    ;  for(const p of list){ 
    ; __append("\n    <a href=\"/product/")
    ; __append(escapeFn( p.id ))
    ; __append("\"><img src=\"")
    ; __append(escapeFn( media(p.id,100).src ))
    ; __append("\" alt=\"\"><span>")
    ; __append(escapeFn( p.title ))
    ; __append("</span><b>")
    ; __append(escapeFn( money(p.price) ))
    ; __append(" BYN</b></a>\n  ")
    ;  } 
    ; __append("\n  <a class=\"accent\" href=\"/catalog?q=")
    ; __append(escapeFn( encodeURIComponent(q) ))
    ; __append("\">Все ")
    ; __append(escapeFn( q?'результаты ('+count+')':'товары' ))
    ; __append( icon('arrow-right') )
    ; __append("</a>\n")
    ;  }else{ 
    ; __append("<strong>Ничего не нашли</strong><a href=\"/catalog\">Открыть каталог ")
    ; __append( icon('arrow-right') )
    ; __append("</a>")
    ;  } 
    ; __append("\n")
  return __output;
},
"contact-fields":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("<label>Ваше имя<input name=\"name\" placeholder=\"Имя\" autocomplete=\"off\" required minlength=\"2\" maxlength=\"80\"></label>\n<label>Телефон<input type=\"tel\" name=\"phone\" placeholder=\"+375 (__) ___-__-__\" autocomplete=\"off\" required maxlength=\"32\"></label>\n<p class=\"notice\">Демонстрационный режим. Введите тестовые данные. Контактные данные не сохраняются и не отправляются.</p>\n<p role=\"alert\" hidden></p>\n")
  return __output;
},
"empty":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("<div class=\"empty\">\n  ")
    ; __append( icon(symbol) )
    ; __append("<h2>")
    ; __append(escapeFn( heading ))
    ; __append("</h2><p>")
    ; __append(escapeFn( message ))
    ; __append("</p>\n  <a class=\"btn primary\" href=\"/catalog\">Перейти в каталог ")
    ; __append( icon('arrow-right') )
    ; __append("</a>\n</div>\n")
  return __output;
},
"card":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("<article class=\"card\" data-product=\"")
    ; __append(escapeFn( p.id ))
    ; __append("\">\n  ")
    ; __append( include('toggles',{p}) )
    ; __append("\n  ")
    ;  if(p.promo){ 
    ; __append("<span class=\"promo-label\">Акция</span>")
    ;  } 
    ; __append("\n  <a href=\"/product/")
    ; __append(escapeFn( p.id ))
    ; __append("\" class=\"card-link\">\n    <div class=\"card-image\"><img src=\"")
    ; __append(escapeFn( media(p.id).src ))
    ; __append("\" srcset=\"")
    ; __append(escapeFn( media(p.id).srcset ))
    ; __append("\" sizes=\"(max-width:640px) 40vw, (max-width:960px) 26vw, 210px\" alt=\"\" loading=\"lazy\"></div>\n    <strong class=\"price\">")
    ; __append(escapeFn( money(p.price) ))
    ; __append(" <small>BYN</small></strong>\n    <h3>")
    ; __append(escapeFn( p.title ))
    ; __append("</h3>\n  </a>\n  <div class=\"card-foot\"><span class=\"stock\">В наличии</span>")
    ; __append( include('add',{p,full:false}) )
    ; __append("</div>\n</article>\n")
  return __output;
},
"toggles":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("<div class=\"toggles\">\n  ")
    ;  for(const [key,glyph,label] of [['favorites','heart','Избранное'],['compare','chart-no-axes-column','Сравнение']]){ 
    ; __append("\n  <button data-toggle=\"")
    ; __append(escapeFn( key ))
    ; __append("\" data-id=\"")
    ; __append(escapeFn( p.id ))
    ; __append("\" aria-pressed=\"")
    ; __append(escapeFn( selection[key].includes(p.id) ))
    ; __append("\" aria-label=\"")
    ; __append(escapeFn( label ))
    ; __append("\" title=\"")
    ; __append(escapeFn( label ))
    ; __append("\">")
    ; __append( icon(glyph) )
    ; __append("</button>\n  ")
    ;  } 
    ; __append("\n</div>\n")
  return __output;
},
"add":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("<button class=\"btn primary add ")
    ; __append(escapeFn( full?'full':'' ))
    ; __append("\" aria-label=\"")
    ; __append(escapeFn( selection.cart[p.id]?'Перейти в корзину':'В корзину' ))
    ; __append("\" data-add=\"")
    ; __append(escapeFn( p.id ))
    ; __append("\" aria-pressed=\"")
    ; __append(escapeFn( !!selection.cart[p.id] ))
    ; __append("\">\n  ")
    ; __append( icon('shopping-cart') )
    ; __append( icon('check') )
    ; __append("\n  ")
    ;  if(full){ 
    ; __append("<span>В корзину</span><span>В корзине</span>")
    ;  } 
    ; __append("\n</button>\n")
  return __output;
},
"spotlight":function(locals,escapeFn,include){
  let __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  let __locals = (locals || {}),
title = __locals.title,
  groups = __locals.groups,
  icon = __locals.icon,
  money = __locals.money,
  media = __locals.media,
  groupOf = __locals.groupOf,
  selection = __locals.selection,
  cart = __locals.cart,
  total = __locals.total,
  q = __locals.q,
  list = __locals.list,
  count = __locals.count,
  section = __locals.section,
  group = __locals.group,
  promo = __locals.promo,
  brands = __locals.brands,
  brand = __locals.brand,
  min = __locals.min,
  max = __locals.max,
  stock = __locals.stock,
  sort = __locals.sort,
  p = __locals.p,
  full = __locals.full,
  symbol = __locals.symbol,
  heading = __locals.heading,
  message = __locals.message,
  day = __locals.day;
    ; __append("    <div class=\"spot-head\"><h2>")
    ; __append( icon('zap') )
    ; __append("Товар дня</h2><span class=\"timer\">")
    ; __append( icon('clock-3') )
    ; __append("<time id=\"clock\">00:00:00</time></span></div>\n    <div class=\"spot-photo\">\n      <a href=\"/product/")
    ; __append(escapeFn( day.id ))
    ; __append("\" aria-label=\"")
    ; __append(escapeFn( day.title ))
    ; __append("\"><img src=\"")
    ; __append(escapeFn( media(day.id).src ))
    ; __append("\" srcset=\"")
    ; __append(escapeFn( media(day.id).srcset ))
    ; __append("\" sizes=\"(max-width:720px) 115px, (max-width:1300px) 210px, 254px\" alt=\"\"></a>\n      ")
    ; __append( include('../parts/toggles',{p:day}) )
    ; __append("\n    </div>\n    <a class=\"spot-name\" href=\"/product/")
    ; __append(escapeFn( day.id ))
    ; __append("\">")
    ; __append(escapeFn( day.title ))
    ; __append("</a>\n    <div class=\"spot-bottom\"><strong class=\"price\">")
    ; __append(escapeFn( money(day.price) ))
    ; __append(" <small>BYN</small></strong>")
    ; __append( include('../parts/add',{p:day,full:false}) )
    ; __append("</div>\n")
  return __output;
}}
;(function init({ base, items, groups, icons }, views, escape, paths, createCatalog, media, money) {
  const { url, rebase } = paths(base)
  const products = new Map(items.map((p) => [p.id, p]))
  const helpers = {
    groups, money, media,
    icon: (name) => icons[name],
    groupOf: (p) => groups.find((g) => g.slug === p.group),
  }
  const { featured, search, queryText, readSelection, filterCatalog, dayItem } =
    createCatalog(items, products, groups, helpers)
  function render(name, data) {
    return views[name](data, escape, (part, more) =>
      render(part.split('/').pop(), { ...data, ...more }))
  }
  function suggest(value) {
    const q = queryText(value)
    const list = q ? search(q) : featured
    return rebase(render('suggest', { ...helpers, q, count: list.length, list: list.slice(0, 5) }))
  }
  window.vsedoPages = { url, items, suggest }
  const page = document.body.dataset.page
  const selection = readSelection(document.cookie)
  if (page === 'home') {
    const spot = document.querySelector('.spotlight')
    const day = dayItem()
    if (Number(spot.querySelector('[data-add]').dataset.add) !== day.id)
      spot.innerHTML = rebase(render('spotlight', { ...helpers, day, selection }))
  }
  if (!['catalog', 'cart', 'checkout', 'favorites', 'compare'].includes(page)) return
  const title = document.querySelector('.crumbs span')
  const cart = Object.entries(selection.cart).map(([id, qty]) => ({ p: products.get(Number(id)), qty }))
  const total = cart.reduce((sum, { p, qty }) => sum + Math.round(p.price * 100) * qty, 0) / 100
  const list = (selection[page] instanceof Array ? selection[page] : []).map((id) => products.get(id))
  const data = { ...helpers, selection, cart, total, list, title: title.textContent }
  if (page === 'catalog') {
    const query = new URLSearchParams(window.location.search)
    Object.assign(data, filterCatalog({ ...Object.fromEntries(query), brand: query.getAll('brand') }))
    document.title = data.title + ' — VSEDO.BY'
    document.querySelector('.search input').value = data.q
    title.textContent = data.title
    function crumb(label, path) {
      const link = document.createElement('a')
      link.href = url(path)
      link.textContent = label
      title.before(link, title.previousElementSibling.cloneNode(true))
    }
    if (data.group || data.q || data.promo) crumb('Каталог', '/catalog')
    if (data.section) crumb(data.group.name, '/catalog?group=' + data.group.slug)
  }
  document.querySelector('main').innerHTML = rebase(render(page, data))
})({"base":"/vsedo-demo/","groups":[{"slug":"power","name":"Электроинструмент","pic":59133,"icon":"drill","sections":[{"slug":"drills","name":"Дрели и шуруповёрты"},{"slug":"hammers","name":"Перфораторы"},{"slug":"grinders","name":"Углошлифовальные машины"},{"slug":"saws","name":"Циркулярные пилы"},{"slug":"jigsaws","name":"Электролобзики"}]},{"slug":"garden","name":"Садовая техника","pic":59139,"icon":"trees","sections":[{"slug":"mowers","name":"Газонокосилки"},{"slug":"chainsaws","name":"Бензопилы"}]},{"slug":"hand","name":"Ручной инструмент","pic":53322,"icon":"wrench","sections":[{"slug":"sets","name":"Наборы инструментов"},{"slug":"boxes","name":"Ящики для инструментов"}]},{"slug":"building","name":"Строительная техника","pic":58991,"icon":"hard-hat","sections":[{"slug":"mixers","name":"Бетоносмесители"}]},{"slug":"air","name":"Компрессоры","pic":58788,"icon":"wind","sections":[{"slug":"compressors","name":"Воздушные компрессоры"}]},{"slug":"welding","name":"Сварочное оборудование","pic":58879,"icon":"zap","sections":[{"slug":"inverters","name":"Сварочные инверторы"}]},{"slug":"measure","name":"Измерительный инструмент","pic":53772,"icon":"ruler","sections":[{"slug":"levels","name":"Лазерные уровни и нивелиры"}]},{"slug":"auto","name":"Автотовары","pic":56712,"icon":"car-front","sections":[{"slug":"jacks","name":"Домкраты"},{"slug":"washers","name":"Мойки высокого давления"},{"slug":"sockets","name":"Наборы головок и бит"}]}],"icons":{"arrow-right":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-arrow-right\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />\n</svg>","arrow-up-down":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-arrow-up-down\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m21 16-4 4-4-4\" />\n  <path d=\"M17 20V4\" />\n  <path d=\"m3 8 4-4 4 4\" />\n  <path d=\"M7 4v16\" />\n</svg>","arrow-up-right":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-arrow-up-right\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M7 7h10v10\" />\n  <path d=\"M7 17 17 7\" />\n</svg>","badge-percent":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-badge-percent\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\" />\n  <path d=\"m15 9-6 6\" />\n  <path d=\"M9 9h.01\" />\n  <path d=\"M15 15h.01\" />\n</svg>","car-front":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-car-front\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\" />\n  <path d=\"M7 14h.01\" />\n  <path d=\"M17 14h.01\" />\n  <rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\" />\n  <path d=\"M5 18v2\" />\n  <path d=\"M19 18v2\" />\n</svg>","chart-no-axes-column":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-chart-no-axes-column\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 21v-6\" />\n  <path d=\"M12 21V3\" />\n  <path d=\"M19 21V9\" />\n</svg>","check":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-check\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 6 9 17l-5-5\" />\n</svg>","chevron-down":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-chevron-down\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m6 9 6 6 6-6\" />\n</svg>","chevron-left":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-chevron-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m15 18-6-6 6-6\" />\n</svg>","chevron-right":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-chevron-right\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m9 18 6-6-6-6\" />\n</svg>","circle-check":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-circle-check\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"m16 9-5.5 5.5L8 12\" />\n</svg>","clock-3":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-clock-3\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 6v6h4\" />\n</svg>","drill":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-drill\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z\" />\n  <path d=\"M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8\" />\n  <path d=\"M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3\" />\n  <path d=\"M18 6h4\" />\n  <path d=\"m5 10-2 8\" />\n  <path d=\"m7 18 2-8\" />\n</svg>","expand":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-expand\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m15 15 6 6\" />\n  <path d=\"m15 9 6-6\" />\n  <path d=\"M21 16v5h-5\" />\n  <path d=\"M21 8V3h-5\" />\n  <path d=\"M3 16v5h5\" />\n  <path d=\"m3 21 6-6\" />\n  <path d=\"M3 8V3h5\" />\n  <path d=\"M9 9 3 3\" />\n</svg>","eye-off":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-eye-off\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" />\n  <path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" />\n  <path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" />\n  <path d=\"m2 2 20 20\" />\n</svg>","eye":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-eye\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />\n</svg>","hard-hat":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-hard-hat\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5\" />\n  <path d=\"M14 6a6 6 0 0 1 6 6v3\" />\n  <path d=\"M4 15v-3a6 6 0 0 1 6-6\" />\n  <rect x=\"2\" y=\"15\" width=\"20\" height=\"4\" rx=\"1\" />\n</svg>","headset":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-headset\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z\" />\n  <path d=\"M21 16v2a4 4 0 0 1-4 4h-5\" />\n</svg>","heart":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-heart\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />\n</svg>","mail":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-mail\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" />\n  <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />\n</svg>","map-pin":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-map-pin\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" />\n  <circle cx=\"12\" cy=\"10\" r=\"3\" />\n</svg>","menu":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-menu\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M4 5h16\" />\n  <path d=\"M4 12h16\" />\n  <path d=\"M4 19h16\" />\n</svg>","minus":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-minus\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n</svg>","package":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-package\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\" />\n  <path d=\"M12 22V12\" />\n  <polyline points=\"3.29 7 12 12 20.71 7\" />\n  <path d=\"m7.5 4.27 9 5.15\" />\n</svg>","phone":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-phone\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\" />\n</svg>","plus":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-plus\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />\n</svg>","ruler":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-ruler\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" />\n  <path d=\"m14.5 12.5 2-2\" />\n  <path d=\"m11.5 9.5 2-2\" />\n  <path d=\"m8.5 6.5 2-2\" />\n  <path d=\"m17.5 15.5 2-2\" />\n</svg>","search":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-search\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />\n</svg>","shield-check":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-shield-check\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />\n  <path d=\"m9 12 2 2 4-4\" />\n</svg>","shopping-cart":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-shopping-cart\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\" />\n  <path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\" />\n  <circle cx=\"18\" cy=\"20\" r=\"2\" />\n  <circle cx=\"8\" cy=\"20\" r=\"2\" />\n</svg>","sliders-horizontal":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-sliders-horizontal\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />\n</svg>","star":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-star\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />\n</svg>","store":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-store\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\" />\n  <path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\" />\n  <path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\" />\n</svg>","trash-2":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-trash-2\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 11v6\" />\n  <path d=\"M14 11v6\" />\n  <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" />\n  <path d=\"M3 6h18\" />\n  <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />\n</svg>","trees":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-trees\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0\" />\n  <path d=\"M7 16v6\" />\n  <path d=\"M13 19v3\" />\n  <path d=\"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5\" />\n</svg>","truck":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-truck\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" />\n  <path d=\"M15 18H9\" />\n  <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\" />\n  <circle cx=\"17\" cy=\"18\" r=\"2\" />\n  <circle cx=\"7\" cy=\"18\" r=\"2\" />\n</svg>","user-round":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-user-round\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"12\" cy=\"8\" r=\"5\" />\n  <path d=\"M20 21a8 8 0 0 0-16 0\" />\n</svg>","wind":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-wind\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\" />\n  <path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\" />\n  <path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\" />\n</svg>","wrench":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-wrench\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\" />\n</svg>","x":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-x\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />\n</svg>","zap":"<svg\n  aria-hidden=\"true\" class=\"icon lucide-zap\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"1.85\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />\n</svg>"},"items":[{"id":52934,"name":"Аккум. дрель-шуруповерт MAKITA DF 333 DWAE в чем. (12.0 В, 2 акк., 2.0 А/ч Li-Ion, 2 скор., 30 Нм, шурупы до 8 мм)","title":"Дрель-шуруповёрт Makita DF333DWAE","sku":"1011745","price":594,"available":true,"brand":"MAKITA","attributes":[["Производитель","MAKITA"],["Штрихкод","0088381872614"]],"group":"power","section":"drills","promo":false},{"id":58847,"name":"Аккум. ударная дрель-шуруповерт WORTEX BD 2030-1 DLi в кор. ALL1 SOLO БЕСЩЕТ., 18 В, 55 Н*м (18.0 В, БЕЗ АКБ И ЗУ, БЕСЩЕТ., УДАРНЫЙ, 2 скор., 55 Н*м,","title":"Ударная дрель-шуруповёрт Wortex BD 2030-1 DLi","sku":"1659283","price":199,"available":true,"brand":"WORTEX","attributes":[["Производитель","WORTEX"],["Штрихкод","6900602864236"]],"group":"power","section":"drills","promo":false},{"id":49448,"name":"Перфоратор MAKITA HR 2470 в чем. (780 Вт, 2.7 Дж, 3 реж., патрон SDS-plus, вес 2.6 кг)","title":"Перфоратор Makita HR 2470","sku":"929467","price":594,"available":true,"brand":"MAKITA","attributes":[["Производитель","MAKITA"],["Штрихкод","0088381081658"]],"group":"power","section":"hammers","promo":false},{"id":57660,"name":"Аккум. перфоратор WORTEX CRH 1810 в чем. ALL1 МЕГА АКЦИЯ БЕСЩЕТ., 18 В, 1.2 Дж, 20 мм, 2х2 А*ч (18.0 В, БЕСЩЕТОЧНЫЙ, , 1.2 Дж, вес 1,14 кг)","title":"Перфоратор Wortex CRH 1810 ALL1","sku":"1636038","price":525.9,"available":true,"brand":"WORTEX","attributes":[["Производитель","WORTEX"],["Штрихкод","6900602862676"]],"group":"power","section":"hammers","promo":true},{"id":58637,"name":"Одноручная углошлифмашина WORTEX LX AG 1211-2 в кор. 1100 Вт, 125 мм, 5500-11000 об/мин, рег. об. (шариковый подшипник, лабиринтное уплотнение, пылеза","title":"Углошлифмашина Wortex LX AG 1211-2","sku":"1650637","price":159,"available":true,"brand":"WORTEX","attributes":[["Производитель","WORTEX"],["Штрихкод","6900602863697"]],"group":"power","section":"grinders","promo":false},{"id":59133,"name":"Одноручная углошлифмашина MAKITA GA 4530 R в кор. (720 Вт, диск 115х22 мм, плавный пуск)","title":"Углошлифмашина Makita GA 4530 R","sku":"1666446","price":273.42,"available":true,"brand":"MAKITA","attributes":[["Производитель","MAKITA"],["Штрихкод","0088381808507"]],"group":"power","section":"grinders","promo":false},{"id":63031,"name":"Пила циркулярная DAEWOO DAS 1900-210","title":"Циркулярная пила Daewoo DAS 1900-210","sku":"46349","price":423.36,"available":true,"brand":"DAEWOO","attributes":[["Производитель","Daewoo Power"],["Штрихкод","8800356880538"]],"group":"power","section":"saws","promo":false},{"id":59434,"name":"Аккум. циркулярная пила WORTEX CCS 1819-1 в чем. ALL1 МЕГА АКЦИЯ с акб и з/у (18.0 В, АКБ 1х4 А*ч, ЗУ 2А, 185х20 мм, до 63 мм)","title":"Циркулярная пила Wortex CCS 1819-1 ALL1","sku":"1671865","price":529,"available":true,"brand":"WORTEX","attributes":[["Производитель","WORTEX"],["Штрихкод","6900602865332"]],"group":"power","section":"saws","promo":true},{"id":59402,"name":"Лобзик электрический MAKITA 4329 в кор. (450 Вт, пропил до 65 мм)","title":"Электролобзик Makita 4329","sku":"1670355","price":276,"available":true,"brand":"MAKITA","attributes":[["Производитель","MAKITA"],["Штрихкод","0088381083102"]],"group":"power","section":"jigsaws","promo":false},{"id":58929,"name":"Аккум. лобзик WORTEX CJS 1330 в чем. ALL1 МЕГА АКЦИЯ БЕСЩЁТ, 18В, 800 — 3800 ход/мин, пропил до 130","title":"Аккумуляторный лобзик Wortex CJS 1330 ALL1","sku":"1661153","price":490,"available":true,"brand":"WORTEX","attributes":[["Производитель","WORTEX"],["Штрихкод","6900602864014"]],"group":"power","section":"jigsaws","promo":true},{"id":59139,"name":"Газонокосилка бензиновая ECO LG-634 самоходная (4.0 л.с., шир. 46 см, самоходная, мульчир., стальн.корпус, травосборник 50 л)","title":"Бензиновая газонокосилка ECO LG-634","sku":"1667021","price":855,"available":true,"brand":"ECO","attributes":[["Производитель","ECO"],["Штрихкод","6976215883162"]],"group":"garden","section":"mowers","promo":false},{"id":55235,"name":"Газонокосилка бензиновая ECO LG-435 (3.5 л.с., шир. 40 см, ручной привод, пластик. корпус, травосборник 40 л)","title":"Бензиновая газонокосилка ECO LG-435","sku":"1555472","price":579,"available":true,"brand":"ECO","attributes":[["Производитель","ECO"],["Штрихкод","8213112891707"]],"group":"garden","section":"mowers","promo":false},{"id":59058,"name":"Бензопила HDC HD-C180 шина 35 см (14″), 3/8″ LP, 1.3 мм, 50 зв. (1.50 кВт, 2.0 л.с., 31.8 см3, вес 4.6 кг) (HDC Equipment)","title":"Бензопила HDC HD-C180, 35 см","sku":"1664596","price":531.5,"available":true,"brand":"HDC EQUIPMENT","attributes":[["Производитель","HDC Equipment"],["Штрихкод","6976215883902"]],"group":"garden","section":"chainsaws","promo":false},{"id":57606,"name":"Бензопила ECO CSP-166 шина 40 см (16″), 3/8″ LP, 1.3 мм, 57 зв. (1.60 кВт, 2.2 л.с., 38 см3, вес 6 кг)","title":"Бензопила ECO CSP-166, 40 см","sku":"1634485","price":284.4,"available":true,"brand":"ECO","attributes":[["Производитель","ECO"],["Штрихкод","8210803862022"]],"group":"garden","section":"chainsaws","promo":false},{"id":53322,"name":"Набор головок и ключей 42предм. 1/2″ 6гр. TOPTUL","title":"Набор головок и ключей Toptul, 42 предмета","sku":"1019820","price":344.7,"available":true,"brand":"TOPTUL","attributes":[["Производитель","TOPTUL"],["Штрихкод","4711671602528"]],"group":"hand","section":"sets","promo":false},{"id":57233,"name":"Набор слесарного инстр-та в чем. 142пр. PRO STARTUL STUTTGART (PRO-142S) (6 граней)","title":"Набор слесарного инструмента Pro Startul, 142 предмета","sku":"1623993","price":598.4,"available":true,"brand":"PRO STARTUL","attributes":[["Производитель","PRO STARTUL"],["Штрихкод","5292578800389"]],"group":"hand","section":"sets","promo":false},{"id":67618,"name":"Ящик для инструментов металлический DEKO DKTB31","title":"Ящик для инструментов Deko DKTB31","sku":"37116","price":81.96,"available":true,"brand":"DEKO","attributes":[["Производитель","Deko"],["Штрихкод","6971674993490"]],"group":"hand","section":"boxes","promo":false},{"id":65393,"name":"Ящик для инструментов TOTAL THPTC202","title":"Ящик для инструментов Total THPTC202","sku":"43174","price":220.74,"available":true,"brand":"TOTAL","attributes":[["Производитель","TOTAL"],["Штрихкод","6925582157031"]],"group":"hand","section":"boxes","promo":false},{"id":58991,"name":"Бетоносмеситель ECO CM-160 (объём 160/119 л, 800 Вт, 230 В, вес 45,3 кг)","title":"Бетоносмеситель ECO CM-160","sku":"1661997","price":796,"available":true,"brand":"ECO","attributes":[["Производитель","ECO"],["Штрихкод","6976215883568"]],"group":"building","section":"mixers","promo":false},{"id":57578,"name":"Бетоносмеситель DGM BK-150C (объем 145/100 л, 850 Вт, 230 В, вес 38,5 кг)","title":"Бетоносмеситель DGM BK-150C","sku":"1633285","price":714,"available":true,"brand":"DGM","attributes":[["Производитель","DGM"],["Штрихкод","5993112891763"]],"group":"building","section":"mixers","promo":false},{"id":58788,"name":"Компрессор DGM AC-225F безмасляный (260 л/мин, 8 атм, коаксиальный, безмасляный, ресив. 24 л, 230 В, 1,5 кВт)","title":"Безмасляный компрессор DGM AC-225F","sku":"1656548","price":408,"available":true,"brand":"DGM","attributes":[["Производитель","DGM"],["Штрихкод","6976215880307"]],"group":"air","section":"compressors","promo":false},{"id":54284,"name":"Компрессор масляный ременной TOTAL TC2301006","title":"Ременной компрессор Total TC2301006","sku":"39396","price":1807.14,"available":true,"brand":"TOTAL","attributes":[["Производитель","TOTAL"],["Штрихкод","6925582193718"]],"group":"air","section":"compressors","promo":false},{"id":58879,"name":"Инвертор сварочный DGM ARC-225 (150-240 В, 20-225 А, 56 В, электроды диам. 1.6-5.0 мм)","title":"Сварочный инвертор DGM ARC-225","sku":"1660374","price":148,"available":true,"brand":"DGM","attributes":[["Производитель","DGM"],["Штрихкод","6976215883193"]],"group":"welding","section":"inverters","promo":false},{"id":54505,"name":"Инвертор сварочный SOLARIS MMA-211 (230В, 20-210 А, 70В, электроды диам. 1.6-4.0 мм, вес 3.9 кг)","title":"Сварочный инвертор Solaris MMA-211","sku":"1036001","price":419.7,"available":true,"brand":"SOLARIS","attributes":[["Производитель","SOLARIS"],["Штрихкод","8213112891219"]],"group":"welding","section":"inverters","promo":false},{"id":53772,"name":"Уровень лазерный TOTAL TLL156506","title":"Лазерный уровень Total TLL156506","sku":"40442","price":220.2,"available":true,"brand":"TOTAL","attributes":[["Производитель","TOTAL"],["Штрихкод","6925582196160"]],"group":"measure","section":"levels","promo":false},{"id":56958,"name":"Нивелир лазерный BOSCH Quigo Green Basic с держателем в кор. (проекция: крест, до 12 м, +/- 0.60 мм/м, резьба 1/4″)","title":"Лазерный нивелир Bosch Quigo Green Basic","sku":"1606129","price":474.66,"available":true,"brand":"BOSCH","attributes":[["Производитель","BOSCH"],["Штрихкод","4059952582535"]],"group":"measure","section":"levels","promo":false},{"id":56712,"name":"Домкрат подкатной 2,5т h400 STARTUL AUTO (ST8014-07) (h min 145мм, h max 400мм)","title":"Подкатной домкрат Startul Auto, 2,5 т","sku":"1601949","price":180.2,"available":true,"brand":"STARTUL","attributes":[["Производитель","STARTUL"],["Штрихкод","5293577801483"]],"group":"auto","section":"jacks","promo":false},{"id":44588,"name":"Домкрат гидравлический подкатной TOTAL THT10832","title":"Гидравлический домкрат Total THT10832","sku":"40379","price":419.76,"available":true,"brand":"TOTAL","attributes":[["Производитель","TOTAL"],["Штрихкод","6925582170047"]],"group":"auto","section":"jacks","promo":false},{"id":59278,"name":"Очиститель высокого давления ECO HPW-1400 (1.65 кВт, 135 бар, 420 л/ч, самовсасывание, активный пеногенератор)","title":"Мойка высокого давления ECO HPW-1400","sku":"1669124","price":279,"available":true,"brand":"ECO","attributes":[["Производитель","ECO"],["Штрихкод","6976215886309"]],"group":"auto","section":"washers","promo":false},{"id":65458,"name":"Мойка высокого давления TOTAL TGT113026","title":"Мойка высокого давления Total TGT113026","sku":"39503","price":285.42,"available":true,"brand":"TOTAL","attributes":[["Производитель","TOTAL"],["Штрихкод","6941639833789"]],"group":"auto","section":"washers","promo":false},{"id":58647,"name":"Набор головок и бит 108пр. TREK (1/4″, 1/2″, 6 граней)","title":"Набор головок и бит Trek, 108 предметов","sku":"1650921","price":170,"available":true,"brand":"TREK","attributes":[["Производитель","TREK"],["Штрихкод","4892023130033"]],"group":"auto","section":"sockets","promo":false},{"id":56974,"name":"Набор головок и бит 172пр. 1/4″,3/8″,1/2″ PRO STARTUL STUTTGART (PRO-172S) (6 граней)","title":"Набор головок и бит Pro Startul, 172 предмета","sku":"1607015","price":408,"available":true,"brand":"PRO STARTUL","attributes":[["Производитель","PRO STARTUL"],["Штрихкод","5292578800341"]],"group":"auto","section":"sockets","promo":false}]}, views, escape, function paths(base) {
  function url(path) {
    const name = path.split(/[?#]/, 1)[0]
    const directory = !name.endsWith('/') && !name.split('/').pop().includes('.')
    return base + name.slice(1) + (directory ? '/' : '') + path.slice(name.length)
  }
  function rebase(html) {
    return html.replace(/\b(href|src|action|srcset)="(\/[^"]*)"/g, (_, key, value) => {
      const result = key === 'srcset'
        ? value.replace(/(^|,\s*)(\/[^\s,]+)/g, (_, sep, path) => sep + url(path))
        : url(value)
      return key + '="' + result + '"'
    })
  }
  return { url, rebase }
},
function createCatalog(items, products, groups, helpers) {
  const normalized = (s) =>
    s
      .toLowerCase()
      .replaceAll('ё', 'е')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
  const aliases = {
    drills: 'шуруповерт дрель',
    hammers: 'перфоратор',
    grinders: 'болгарка ушм',
    saws: 'дисковая',
    chainsaws: 'пила цепная',
    washers: 'минимойка',
  }
  const russianBrands = {
    MAKITA: 'макита',
    WORTEX: 'вортекс',
    DEKO: 'деко',
    BOSCH: 'бош',
    ECO: 'эко',
    DAEWOO: 'дэу',
    TOTAL: 'тотал',
    SOLARIS: 'солярис',
    TOPTUL: 'топтул',
    STARTUL: 'стартул',
  }
  const index = new Map(
    items.map((p) => {
      const g = helpers.groupOf(p)
      const name = [
        p.name,
        p.title,
        p.sku,
        p.brand,
        russianBrands[p.brand],
        g.name,
        g.sections.find((s) => s.slug === p.section).name,
        aliases[p.section],
        p.attributes.flat().join(' '),
      ].join(' ')
      return [p.id, normalized(name).replaceAll(' ', '')]
    }),
  )
  function search(q) {
    if (!q) return items
    const parts = normalized(q).split(' ').filter(Boolean)
    if (!parts.length) return []
    return items.filter((p) => parts.every((word) => index.get(p.id).includes(word)))
  }
  const featured = [
    63031, 52934, 57606, 59402, 58788, 53322, 58637, 59139, 58879, 67618, 56958, 58991,
  ].map((id) => products.get(id))
  function dayItem() {
    const ids = [52934, 63031, 59402, 58788, 58879, 59139, 57606]
    // Подборка меняется в полночь по Минску.
    const day = Math.floor((Date.now() + 10800000) / 86400000)
    return products.get(ids[(day + 6) % ids.length])
  }
  const queryText = (q) => (typeof q === 'string' ? q.trim().slice(0, 100) : '')
  function filterCatalog(params) {
    const q = queryText(params.q)
    const section = groups.flatMap((g) => g.sections).find((s) => s.slug === params.section)
    const group = groups.find((g) => (section ? g.sections.includes(section) : g.slug === params.group))
    const promo = params.promo === '1'
    const title = q
      ? 'Поиск по запросу «' + q + '»'
      : section?.name || group?.name || (promo ? 'Акции' : 'Каталог товаров')
    const base = search(q).filter(
      (p) =>
        (!group || p.group === group.slug) && (!section || p.section === section.slug) && (!promo || p.promo),
    )
    const brands = Array.from(new Set(base.map((p) => p.brand))).sort()
    const brand = [params.brand].flat().filter((b) => brands.includes(b))
    const amount = (v) => (/^\d{1,7}([.,]\d{1,2})?$/.test(queryText(v)) ? Number(v.replace(',', '.')) : '')
    const min = amount(params.min),
      max = amount(params.max)
    const sort = ['asc', 'desc', 'name'].includes(params.sort) ? params.sort : 'popular'
    const list = base.filter(
      (p) =>
        (!brand.length || brand.includes(p.brand)) &&
        (min === '' || p.price >= min) &&
        (max === '' || p.price <= max) &&
        (!params.stock || p.available),
    )
    if (sort === 'asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
    if (sort === 'popular')
      list.sort(
        (a, b) =>
          (featured.includes(a) ? featured.indexOf(a) : 100) -
          (featured.includes(b) ? featured.indexOf(b) : 100),
      )
    return { title, list, q, section, group, promo, brands, brand, min, max, sort, stock: !!params.stock }
  }

  // Из браузера принимаем только коды товаров и количество. Цены хранятся на сервере.
  function readSelection(cookie = '') {
    let data
    try {
      data = JSON.parse(
        decodeURIComponent(
          cookie
            .split('; ')
            .find((s) => s.startsWith('selection='))
            ?.slice(10) || '{}',
        ),
      )
    } catch {
      data = {}
    }
    const validIds = (a) => (Array.isArray(a) ? [...new Set(a.filter((id) => products.has(id)))] : [])
    const cart = Object.fromEntries(
      Object.entries(data?.cart || {}).filter(
        ([id, n]) => products.has(Number(id)) && String(+id) === id && Number.isInteger(n) && n >= 1 && n <= 99,
      ),
    )
    return { cart, favorites: validIds(data?.favorites), compare: validIds(data?.compare) }
  }
  return { search, featured, dayItem, queryText, filterCatalog, readSelection }
},
function media(key, width = 240) {
  const path = typeof key === 'number' ? 'images/' + key : 'banners/' + key
  const widths = images[path]
  const url = (w) => '/' + path + '-' + w + '.webp'
  return {
    src: url(widths.find((w) => w >= width) ?? widths.at(-1)),
    srcset: widths.map((w) => url(w) + ' ' + w + 'w').join(', '),
  }
},
(n) =>
  new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n))
})()
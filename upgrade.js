
(function(){
  if (!Array.isArray(S.purchases)) S.purchases = [];
  if (!Array.isArray(S.categories)) S.categories = ['Grocery','Electronics','Mobile Accessories','General Store'];
  function addNav(parent, label, icon, mobile){
    var b=document.createElement('button'); b.dataset.page='purchases';
    b.innerHTML=mobile?'<b>'+icon+'</b>Purchase':'<span class="ico">'+icon+'</span>'+label;
    parent.appendChild(b); b.addEventListener('click',function(){go('purchases');});
  }
  var side=document.getElementById('sideNav'), mobile=document.getElementById('mobileNav');
  if(side) addNav(side,'Purchase Invoices','🛒',false);
  if(mobile) addNav(mobile,'Purchase','🛒',true);
  var page=document.createElement('section'); page.id='purchases'; page.className='page';
  page.innerHTML='<div class="heading"><div><h2>Purchase invoices</h2><p>Record supplier purchases and automatically increase stock.</p></div><button class="btn" onclick="openPurchase()">＋ New purchase</button></div><div class="toolbar"><input class="search" id="purchaseSearch" placeholder="Search invoice or supplier..." oninput="renderPurchases()" style="max-width:320px"><button class="btn light" onclick="exportCSV(\'purchases\')">Export CSV</button></div><div class="tablewrap"><table><thead><tr><th>Purchase invoice</th><th>Date</th><th>Supplier</th><th>Payment</th><th class="right">Total</th><th>Action</th></tr></thead><tbody id="purchaseRows"></tbody></table></div>';
  var content=document.querySelector('.content'); if(content) content.appendChild(page);
  var oldGo=window.go;
  window.go=function(id){oldGo(id);if(id==='purchases'){document.getElementById('pageTitle').textContent='Purchase Invoices';renderPurchases();}};
  window.purchaseCart=[];
  window.openPurchase=function(){
    var opts=S.products.map(function(p){return '<option value="'+safe(p.id)+'">'+safe(p.name)+' (stock '+Number(p.stock||0)+')</option>';}).join('');
    modal('Create purchase invoice','<form id="purchaseForm"><div class="formgrid"><div class="field"><label>Supplier name *</label><input name="supplier" required placeholder="Supplier / wholesaler"></div><div class="field"><label>Purchase date</label><input name="date" type="date" value="'+today()+'" required></div></div><div class="field"><label>Add product</label><div class="row"><select id="purchaseProduct"><option value="">Choose product</option>'+opts+'</select><input id="purchaseQty" type="number" min="1" step="1" value="1" aria-label="Quantity" style="max-width:82px"><input id="purchasePrice" type="number" min="0" step=".01" placeholder="Unit cost" aria-label="Unit cost" style="max-width:115px"><button class="btn" type="button" onclick="addPurchaseLine()">Add</button></div></div><div id="purchaseLines"><div class="empty">Add purchased products.</div></div><div class="formgrid"><div class="field"><label>Payment method</label><select id="purchaseMethod"><option>Cash</option><option>UPI</option><option>Card</option><option>Bank transfer</option><option>Credit / Other</option></select></div><div class="field"><label>Note</label><input id="purchaseNote" placeholder="Optional"></div></div><div class="totalbar"><span>Purchase total</span><span id="purchaseTotal">'+money(0)+'</span></div><button class="btn" style="width:100%;margin-top:12px">Save purchase & print</button></form>');
    window.purchaseCart=[];
    document.getElementById('purchaseForm').onsubmit=function(e){
      e.preventDefault(); if(!purchaseCart.length)return alert('Add at least one product.');
      var d=Object.fromEntries(new FormData(e.target)), total=purchaseCart.reduce(function(a,l){return a+l.qty*l.cost;},0);
      for(var l of purchaseCart){var p=S.products.find(function(x){return x.id===l.id;});if(!p)return alert('A selected product no longer exists.');}
      purchaseCart.forEach(function(l){var p=S.products.find(function(x){return x.id===l.id;});p.stock=Number(p.stock||0)+l.qty;p.cost=l.cost;});
      var rec={id:uid(),invoice:'PUR-'+Date.now().toString().slice(-7),date:d.date,supplier:d.supplier.trim(),lines:purchaseCart.map(function(x){return Object.assign({},x);}),total:total,paymentMethod:document.getElementById('purchaseMethod').value,note:document.getElementById('purchaseNote').value.trim(),created:new Date().toISOString()};
      S.purchases.unshift(rec);persist();closeModal();renderAll();printPurchase(rec.id);
    };
  };
  window.addPurchaseLine=function(){
    var id=document.getElementById('purchaseProduct').value, qty=Number(document.getElementById('purchaseQty').value), p=S.products.find(function(x){return x.id===id;}), cost=Number(document.getElementById('purchasePrice').value || (p&&p.cost) || 0);
    if(!p)return alert('Select a product.'); if(!Number.isInteger(qty)||qty<1||!Number.isFinite(cost)||cost<0)return alert('Enter a valid quantity and unit cost.');
    var line=purchaseCart.find(function(x){return x.id===id;}); if(line){line.qty+=qty;line.cost=cost;}else purchaseCart.push({id:p.id,name:p.name,qty:qty,cost:cost});renderPurchaseLines();
  };
  window.renderPurchaseLines=function(){
    var el=document.getElementById('purchaseLines'), total=purchaseCart.reduce(function(a,l){return a+l.qty*l.cost;},0);
    if(!purchaseCart.length){el.innerHTML='<div class="empty">Add purchased products.</div>';document.getElementById('purchaseTotal').textContent=money(0);return;}
    el.innerHTML='<div class="tablewrap"><table style="min-width:440px"><thead><tr><th>Product</th><th>Qty</th><th>Unit cost</th><th>Total</th><th></th></tr></thead><tbody>'+purchaseCart.map(function(l,i){return '<tr><td>'+safe(l.name)+'</td><td>'+l.qty+'</td><td>'+money(l.cost)+'</td><td>'+money(l.qty*l.cost)+'</td><td><button class="btn danger sm" type="button" onclick="removePurchaseLine('+i+')">×</button></td></tr>';}).join('')+'</tbody></table></div>';
    document.getElementById('purchaseTotal').textContent=money(total);
  };
  window.removePurchaseLine=function(i){purchaseCart.splice(i,1);renderPurchaseLines();};
  window.renderPurchases=function(){
    var q=(document.getElementById('purchaseSearch')?.value||'').toLowerCase(), rows=document.getElementById('purchaseRows');
    rows.innerHTML=S.purchases.filter(function(p){return (p.invoice+' '+p.supplier).toLowerCase().includes(q);}).map(function(p){return '<tr><td><b>'+safe(p.invoice)+'</b></td><td>'+safe(p.date)+'</td><td>'+safe(p.supplier)+'</td><td><span class="pill">'+safe(p.paymentMethod||'Cash')+'</span></td><td class="right">'+money(p.total)+'</td><td><button class="btn light sm" onclick="printPurchase(\''+safe(p.id)+'\')">Print</button></td></tr>';}).join('')||'<tr><td colspan="6" class="empty">No purchase invoices yet.</td></tr>';
  };
  window.printPurchase=function(id){
    var p=S.purchases.find(function(x){return x.id===id;}); if(!p)return; var shop=S.settings||{};
    document.getElementById('invoicePrint').innerHTML='<div style="max-width:760px;margin:20px auto;padding:25px;color:#111;font-family:Arial"><div style="display:flex;justify-content:space-between;border-bottom:2px solid #1c6049;padding-bottom:18px"><div><h1 style="margin:0;color:#1c6049">'+safe(shop.name||'Your Shop')+'</h1><p>'+safe(shop.address||'')+'<br>'+safe(shop.phone||'')+'</p></div><div style="text-align:right"><h2>PURCHASE</h2><b>'+safe(p.invoice)+'</b><br>'+safe(p.date)+'</div></div><p><b>Supplier:</b> '+safe(p.supplier)+'</p><table style="width:100%;border-collapse:collapse"><thead><tr><th>Item</th><th>Qty</th><th>Unit cost</th><th>Total</th></tr></thead><tbody>'+p.lines.map(function(l){return '<tr><td>'+safe(l.name)+'</td><td>'+l.qty+'</td><td>'+money(l.cost)+'</td><td>'+money(l.qty*l.cost)+'</td></tr>';}).join('')+'</tbody></table><h2 style="text-align:right">Total: '+money(p.total)+'</h2><p>Payment: '+safe(p.paymentMethod||'Cash')+'</p><p>'+safe(p.note||'')+'</p><button class="btn no-print" onclick="window.print()">Print purchase</button></div>';
    go('invoicePrint');setTimeout(function(){window.print();},180);
  };
  var oldExport=window.exportCSV;
  window.exportCSV=function(kind){
    if(kind!=='purchases')return oldExport(kind);
    var rows=S.purchases.map(function(p){return [p.invoice,p.date,p.supplier,p.paymentMethod||'Cash',p.total];}),head=['Purchase invoice','Date','Supplier','Payment method','Total'];
    var csv=[head].concat(rows).map(function(r){return r.map(function(x){return '"'+String(x??'').replace(/"/g,'""')+'"';}).join(',');}).join('\n');
    download(csv,'jk-purchases.csv','text/csv');
  };
  var oldRenderAll=window.renderAll;
  window.renderAll=function(){oldRenderAll();renderPurchases();};
  persist();
})();

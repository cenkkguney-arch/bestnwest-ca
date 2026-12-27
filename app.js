
document.querySelectorAll('form.quote').forEach(function(f){
 f.addEventListener('submit',function(e){e.preventDefault();
  var d=new FormData(f);
  var t='Hello Best & West, I would like a free quote.%0A'
   +'Name: '+encodeURIComponent(d.get('name'))+'%0A'
   +'Phone: '+encodeURIComponent(d.get('phone'))+'%0A'
   +'City: '+encodeURIComponent(d.get('city'))+'%0A'
   +'Service: '+encodeURIComponent(d.get('service'))+'%0A'
   +'Approx. size: '+encodeURIComponent(d.get('size')||'-')+'%0A'
   +'Message: '+encodeURIComponent(d.get('message')||'-');
  window.open('https://wa.me/16479603326?text='+t,'_blank');
 });});

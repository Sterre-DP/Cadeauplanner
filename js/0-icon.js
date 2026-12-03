/* Maakt het app-icoon (pakje met strik) als PNG uit icon.svg, zodat iPhone en Android het als beginschermicoon gebruiken. */
(()=>{
  const img=new Image();
  img.onload=()=>{try{
    const mk=s=>{const c=document.createElement('canvas');c.width=c.height=s;c.getContext('2d').drawImage(img,0,0,s,s);return c.toDataURL('image/png')};
    const u180=mk(180);if(!/^data:image\/png/.test(u180)||u180.length<2000)return;
    document.querySelectorAll('link[rel="apple-touch-icon"]').forEach(l=>l.href=u180);
    const fav=document.querySelector('link[rel="icon"][type="image/png"]');if(fav)fav.href=mk(192);
  }catch(e){}};
  img.src='icon.svg?v=2';
})();

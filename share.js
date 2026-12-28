const notice=document.getElementById('notice')
let announce
for(const button of document.querySelectorAll('button[data-share]')){
  button.hidden=false
  button.onclick=async()=>{
    const link=button.closest('li')?.querySelector('a')
    const title=link?.querySelector('strong')?.textContent || document.querySelector('h1').textContent
    const url=link?.href || document.querySelector('link[rel=canonical]').href
    try {
      if(navigator.share){await navigator.share({title,url});return}
      await navigator.clipboard.writeText(url)
      notice.textContent='Enlace copiado'
      clearTimeout(announce)
      announce=setTimeout(()=>notice.textContent='',2400)
    }catch(e){if(e.name!=='AbortError')prompt('Copia este enlace',url)}
  }
}

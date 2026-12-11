/* Export previews stay in-page, so browser popup policies cannot swallow reports. */
window.ExportViewer={
  open({title,html,image,filename}){
    const previous=document.getElementById('exportViewer');if(previous)previous.close();
    const dialog=document.createElement('dialog');dialog.id='exportViewer';
    const toolbar=document.createElement('div');toolbar.className='export-toolbar';
    const heading=document.createElement('strong');heading.textContent=title;toolbar.appendChild(heading);
    const close=document.createElement('button');close.textContent='关闭 / Close';close.onclick=()=>dialog.close();
    const download=document.createElement('a');download.textContent='下载 / Download';download.download=filename;
    const objectURL=html?URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'})):null;
    download.href=objectURL||image;toolbar.append(download,close);dialog.appendChild(toolbar);
    if(html){const frame=document.createElement('iframe');frame.title=title;frame.srcdoc=html;dialog.appendChild(frame);}
    else{const img=document.createElement('img');img.src=image;img.alt=title;dialog.appendChild(img);}
    dialog.addEventListener('close',()=>{if(objectURL)URL.revokeObjectURL(objectURL);dialog.remove();},{once:true});
    document.body.appendChild(dialog);dialog.showModal();
  }
};

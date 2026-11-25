// Rasterize the visible, local HTML overview for the laptop screen.
export function createSlidePreview(element){
  const bounds=element.getBoundingClientRect();
  const surface=document.createElement('canvas');surface.width=1560;surface.height=960;
  const ctx=surface.getContext('2d');ctx.fillStyle='#101b22';ctx.fillRect(0,0,surface.width,surface.height);
  const scale=Math.min(1480/bounds.width,880/bounds.height);
  ctx.translate((surface.width-bounds.width*scale)/2,(surface.height-bounds.height*scale)/2);ctx.scale(scale,scale);ctx.translate(-bounds.left,-bounds.top);
  function paint(node){
    const style=getComputedStyle(node),rect=node.getBoundingClientRect();
    if(style.display==='none'||style.visibility==='hidden'||Number(style.opacity)===0||!rect.width||!rect.height)return;
    ctx.save();ctx.globalAlpha*=Number(style.opacity);
    if(style.backgroundColor!=='rgba(0, 0, 0, 0)'){
      ctx.fillStyle=style.backgroundColor;ctx.beginPath();ctx.roundRect(rect.left,rect.top,rect.width,rect.height,parseFloat(style.borderRadius)||0);ctx.fill();
    }
    const border=parseFloat(style.borderTopWidth);
    if(border){ctx.strokeStyle=style.borderTopColor;ctx.lineWidth=style.borderTopStyle==='double'?1:border;ctx.strokeRect(rect.left,rect.top,rect.width,rect.height);if(style.borderTopStyle==='double')ctx.strokeRect(rect.left+3,rect.top+3,rect.width-6,rect.height-6);}
    for(const child of node.childNodes){
      if(child.nodeType===Node.ELEMENT_NODE)paint(child);
      else if(child.nodeType===Node.TEXT_NODE){
        ctx.fillStyle=style.color;ctx.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;ctx.textBaseline='alphabetic';
        for(const match of child.textContent.matchAll(/\S+/g)){
          const range=document.createRange();range.setStart(child,match.index);range.setEnd(child,match.index+match[0].length);
          const box=range.getBoundingClientRect();
          const metrics=ctx.measureText(match[0]);
          const ascent=metrics.fontBoundingBoxAscent??parseFloat(style.fontSize)*.8;
          const descent=metrics.fontBoundingBoxDescent??parseFloat(style.fontSize)*.2;
          ctx.fillText(match[0],box.left,box.top+(box.height-ascent-descent)/2+ascent);
        }
      }
    }
    ctx.restore();
  }
  paint(element);return surface;
}

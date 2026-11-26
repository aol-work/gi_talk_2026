export function evaluationCardRange(slide,index){
  const duration=(card,i)=>slide.originalExamples&&i===0?slide.originalExamples.length*3:(card.table||card.screenshot)?3:1;
  const start=slide.cards.slice(0,index).reduce((sum,card,i)=>sum+duration(card,i),0);
  return {start,end:start+duration(slide.cards[index],index)-1};
}
export function evaluationStepCount(slide){
  if(slide.originalExamples)return evaluationCardRange(slide,slide.cards.length-1).end+1;
  if(slide.takeawayCards)return slide.cards.length*2;
  if(slide.revealItems)return slide.cards.reduce((sum,card)=>sum+1+(card.items?.length??0),0);
  return slide.cards.length;
}

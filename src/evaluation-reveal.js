export function evaluationStepCount(slide){
  if(slide.takeawayCards)return slide.cards.length*2;
  if(slide.revealItems)return slide.cards.reduce((sum,card)=>sum+1+(card.items?.length??0),0);
  return slide.cards.length;
}

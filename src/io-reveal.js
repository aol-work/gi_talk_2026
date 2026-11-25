// Text und Grafik wechseln gemeinsam; ein eigener Schritt stellt den Ausgangszustand wieder her.
export const ioRevealStages = [
  {step:0}, {step:1},
  {step:1,textPose:'input',scenePose:'input'}, {step:1},
  {step:2}, {step:3}, {step:4},
  {step:4,textPose:'output',scenePose:'output'}, {step:4},
  {step:5}, {step:6}, {step:7}, {step:8}, {step:9}, {step:10}, {step:11},
];
export function ioRevealState(index) {
  const stage=ioRevealStages[Math.max(0,Math.min(ioRevealStages.length-1,index))];
  return {...stage, sceneStep:stage.step<=4?stage.step:stage.step<=6?4:Math.min(8,stage.step-2)};
}

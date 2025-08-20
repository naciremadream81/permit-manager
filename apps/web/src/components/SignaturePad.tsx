import { useRef, useState } from 'react';
export default function SignaturePad({ onChange }:{ onChange:(pngBase64:string)=>void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing,setDrawing] = useState(false);
  const getPoint = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const onDown = (e: React.MouseEvent<HTMLCanvasElement>) => { setDrawing(true); const {x,y}=getPoint(e); const ctx=canvasRef.current!.getContext('2d')!; ctx.beginPath(); ctx.moveTo(x,y); };
  const onMove = (e: React.MouseEvent<HTMLCanvasElement>) => { if(!drawing) return; const {x,y}=getPoint(e); const ctx=canvasRef.current!.getContext('2d')!; ctx.lineWidth=2; ctx.lineCap='round'; ctx.lineTo(x,y); ctx.stroke(); };
  const onUp = () => { setDrawing(false); const data = canvasRef.current!.toDataURL('image/png').split(',')[1]; onChange(data); };
  return <canvas ref={canvasRef} width={600} height={200} onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp}
    style={{ border:'1px dashed #bbb', background:'#fff', width:'100%', maxWidth:600 }}/>;
}

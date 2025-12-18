import { forwardRef } from "react";

const Canvas = forwardRef<HTMLCanvasElement>((_, ref) => {
  return (
    <div className="w-full bg-black rounded-lg overflow-hidden flex items-center justify-center min-h-96">
      <canvas
        ref={ref}
        className="max-w-full max-h-96 object-contain"
        width={512}
        height={512}
      />
    </div>
  );
});

Canvas.displayName = "Canvas";

export default Canvas;

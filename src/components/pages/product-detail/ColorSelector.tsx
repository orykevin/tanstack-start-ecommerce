
interface Color {
  name: string;
  class: string;
}

interface ColorSelectorProps {
  colors: Color[];
  selectedColor: Color;
  onSelect: (color: Color) => void;
}

export default function ColorSelector({ colors, selectedColor, onSelect }: ColorSelectorProps) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-medium text-slate-900 dark:text-white">Color: <span className="font-normal text-slate-500">{selectedColor.name}</span></h3>
      <div className="flex items-center gap-3">
        {colors.map((color) => (
          <label 
            key={color.name}
            onClick={() => onSelect(color)}
            className={`relative -m-0.5 flex cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none 
              ${selectedColor.name === color.name 
                ? 'ring-2 ring-[#137fec] ring-offset-2 ring-offset-[#f6f7f8] dark:ring-offset-[#101922]' 
                : 'hover:ring-2 hover:ring-slate-300 ring-offset-2 ring-offset-[#f6f7f8] dark:ring-offset-[#101922]'}`}
          >
            <span className="sr-only">{color.name}</span>
            <span aria-hidden="true" className={`h-8 w-8 rounded-full border border-black/10 ${color.class}`}></span>
          </label>
        ))}
      </div>
    </div>
  );
}

import React from 'react';

interface SvgTextLogoProps {
  text: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string | number;
  fill?: string;
  letterSpacing?: number;
  className?: string;
}

const SvgTextLogo: React.FC<SvgTextLogoProps> = ({
  text,
  fontSize = 48,
  fontFamily = 'Arial, sans-serif',
  fontWeight = 'bold',
  fill = 'currentColor',
  letterSpacing = 0,
  className = '',
}) => {
  return (
    <svg
      viewBox={`0 0 ${text.length * fontSize} ${fontSize * 1.5}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <text
        x="10"
        y={fontSize}
        fontSize={fontSize}
        fontFamily={fontFamily}
        fontWeight={fontWeight}
        fill={fill}
        letterSpacing={letterSpacing}
        dominantBaseline="middle"
      >
        {text}
      </text>
    </svg>
  );
};

export default SvgTextLogo;
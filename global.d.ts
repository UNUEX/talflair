// global.d.ts
import * as React from "react";

declare global {
  namespace JSX {
    // Тип, который используется в React.createElement / TSX
    type Element = React.ReactElement;
    // Шаблон для всех встроенных элементов
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

declare module "react-player" {
  import React from "react";
  export interface ReactPlayerProps {
    url?: string | string[];
    controls?: boolean;
    width?: string | number;
    height?: string | number;
    playing?: boolean;
    loop?: boolean;
    muted?: boolean;
    className?: string;
    style?: React.CSSProperties;
    onEnded?: () => void;
  }
  export default class ReactPlayer extends React.Component<ReactPlayerProps> {}
}

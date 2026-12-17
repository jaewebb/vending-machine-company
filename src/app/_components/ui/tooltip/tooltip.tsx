import * as React from 'react';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import styles from './tooltip.module.css';
import type { ReactNode } from "react";

interface TooltipProps {
  children: ReactNode;
  text: string;
}

export function Tooltip({children, text}: TooltipProps) {
  return (
    <BaseTooltip.Provider>
      <div className="flex border porder-primary bg-white">
        <BaseTooltip.Root>
          <BaseTooltip.Trigger className={styles.Button} aria-label="Bold">
            {children}
          </BaseTooltip.Trigger>
          <BaseTooltip.Portal>
            <BaseTooltip.Positioner sideOffset={11}>
              <BaseTooltip.Popup className={styles.Popup}>
                <BaseTooltip.Arrow className={styles.Arrow} />
                {text}
              </BaseTooltip.Popup>
            </BaseTooltip.Positioner>
          </BaseTooltip.Portal>
        </BaseTooltip.Root>
      </div>
    </BaseTooltip.Provider>
  );
}

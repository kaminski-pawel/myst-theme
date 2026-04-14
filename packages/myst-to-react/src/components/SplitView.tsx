import type { ReactNode } from 'react';
import classNames from 'classnames';

export type SplitViewProps = {
  id?: string;
  className?: string;
  fullscreen?: boolean;
  header?: ReactNode;
  leftPane: ReactNode;
  rightPane: ReactNode;
  headerClassName?: string;
  leftPaneClassName?: string;
  rightPaneClassName?: string;
};

/**
 * Generic two-pane shell with an optional header row.
 *
 * Layout:
 * - Row 1: header spans both columns
 * - Row 2: left and right panes
 */
export function SplitView({
  id,
  className,
  fullscreen,
  header,
  leftPane,
  rightPane,
  headerClassName,
  leftPaneClassName,
  rightPaneClassName,
}: SplitViewProps) {
  const hasHeader = header != null;

  return (
    <figure
      id={id}
      className={classNames(
        'relative grid grid-cols-2 gap-0',
        {
          'grid-rows-[3rem_1fr]': hasHeader,
          'grid-rows-[1fr]': !hasHeader,
          'rounded shadow-lg': !fullscreen,
          'm-0': fullscreen,
        },
        className,
      )}
    >
      {hasHeader && (
        <div className={classNames('col-span-2', headerClassName)}>
          {header}
        </div>
      )}
      <div className={leftPaneClassName}>{leftPane}</div>
      <div className={rightPaneClassName}>{rightPane}</div>
    </figure>
  );
}

import React, { Children, useState } from 'react';
import clsx from 'clsx';

export interface TabsProps {
  defaultIndex?: number;
  children: React.ReactNode;
}

export interface TabProps {
  label: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

export const Tabs: React.FC<TabsProps> & { Tab: React.FC<TabProps> } = ({ defaultIndex = 0, children }) => {
  const [active, setActive] = useState(defaultIndex);
  const tabs = Children.toArray(children).filter(
    (child: any) => child.type.displayName === 'Tab'
  );
  return (
    <div>
      <div className="flex space-x-2 mb-3 border-b border-dark-border">
        {tabs.map((child: any, idx: number) => (
          <button
            key={idx}
            disabled={child.props.disabled}
            className={clsx(
              'px-3 py-2 font-medium text-sm rounded-t',
              active === idx
                ? 'border-b-2 border-dark-accent text-dark-accent'
                : 'text-dark-muted hover:text-dark-accent',
              child.props.disabled ? 'opacity-50 cursor-not-allowed' : ''
            )}
            onClick={() => setActive(idx)}
          >
            {child.props.label}
          </button>
        ))}
      </div>
      <div>
        {tabs[active]}
      </div>
    </div>
  );
};

export const Tab: React.FC<TabProps> = ({ children }) => <div>{children}</div>;
Tab.displayName = 'Tab';
Tabs.Tab = Tab;

export default Tabs;

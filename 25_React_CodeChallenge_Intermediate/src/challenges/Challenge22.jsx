import { createContext, useContext, useState } from 'react';

const TabsContext = createContext(null);

function Tabs({ children }) {
  const [active, setActive] = useState('one');
  return <TabsContext.Provider value={{ active, setActive }}>{children}</TabsContext.Provider>;
}

Tabs.List = function TabsList({ children }) {
  return <div className="tabs-list">{children}</div>;
};

Tabs.Trigger = function TabsTrigger({ id, children }) {
  const { active, setActive } = useContext(TabsContext);
  return (
    <button className={`tab-btn ${active === id ? 'active' : ''}`} onClick={() => setActive(id)}>
      {children}
    </button>
  );
};

Tabs.Panel = function TabsPanel({ id, children }) {
  const { active } = useContext(TabsContext);
  if (active !== id) return null;
  return <div className="card-item">{children}</div>;
};

export default function Challenge22() {
  return (
    <Tabs>
      <Tabs.List>
        <Tabs.Trigger id="one">One</Tabs.Trigger>
        <Tabs.Trigger id="two">Two</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel id="one">First panel content.</Tabs.Panel>
      <Tabs.Panel id="two">Second panel content.</Tabs.Panel>
    </Tabs>
  );
}

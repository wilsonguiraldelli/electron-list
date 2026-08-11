import { useState } from 'react'
import { Item } from './components/Item';
import { Button } from './components/Button';
import { ButtonsColumn, SideColumn } from './components/Columns/Columns';

function App(): React.JSX.Element {

  const items = [
    'HTML',
    'JAVASCRIPT',
    'REACT',
    'CSS',
    'ELECTRON',
    'NODE.JS',
    'EXPRESS',
    'POSTGRESQL',
    'SQLITE',
    'MYSQL',
  ];

  const [leftItems, setLeftItems] = useState<string[]>(items);

  const [rightItems, setRightItems] = useState<string[]>([]);
  const [selectedLeftItems, setSelectedLeftItems] = useState<string[]>([]);
  const [selectedRightItems, setSelectedRightItems] = useState<string[]>([]);

  const isSelectedLeft = (item) => {
    return selectedLeftItems.includes(item)
  }

  const isSelectedRight = (item) => {
    return selectedRightItems.includes(item)
  }

  const selectLeftItem = (item) => {
    const isSelected = isSelectedLeft(item);

    if (!isSelected) {
      setSelectedLeftItems((previus) => [...previus, item])
      return;
    }

    setSelectedLeftItems((previus) => previus.filter(prevItem => prevItem === item))
  }

  const selectRightItem = (item) => {
    const isSelected = isSelectedRight(item);

    if (!isSelected) {
      setSelectedRightItems((previus) => [...previus, item])
      return;
    }

    setSelectedRightItems((previus) => previus.filter(prevItem => prevItem === item))
  };

  const resetSelected = () => {
    setSelectedLeftItems([]);
    setSelectedRightItems([]);
  }

  const forwardAll = () => {
    setRightItems(items);
    resetSelected();
    setLeftItems([]);
  }

  const rewindAll = () => {
    setLeftItems(items);
    resetSelected();
    setRightItems([]);
  }

  const forwardSelected = () => {
    setRightItems((previus) => [...previus, ...selectedLeftItems]);
    setLeftItems((previus) => previus.filter(item => !isSelectedLeft(item)));
    resetSelected();
  }

  const rewindSelected = () => {
    setLeftItems((previus) => [...previus, ...selectedRightItems]);
    setRightItems((previus) => previus.filter(item => !isSelectedRight(item)));
    resetSelected();
  }

  return (
    <div style={{ display: 'flex', border: '1px solid #000', height: '400px' }}>
      <SideColumn>
        {leftItems.map(item => (
          <Item key={item} item={item} isSelected={isSelectedLeft(item)} selectItem={selectLeftItem} />
        ))}
      </SideColumn>
      <ButtonsColumn>
        <Button label='>>' onClick={forwardAll} disabled={leftItems.length === 0} />
        <Button label='>' onClick={forwardSelected} disabled={leftItems.length === 0} />
        <div style={{ height: '12px'}} />
        <Button label='<' onClick={rewindSelected} disabled={rightItems.length === 0} />
        <Button label='<<' onClick={rewindAll} disabled={rightItems.length === 0} />

      </ButtonsColumn>
      <SideColumn>
        {rightItems.map(item => (
          <Item key={item} item={item} isSelected={isSelectedRight(item)} selectItem={selectRightItem} />
        ))}
      </SideColumn>
    </div>
  )
}

export default App

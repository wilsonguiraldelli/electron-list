type ItemProps = {  
  item: string;
  isSelected: boolean;
  selectItem: (item: string) => void;
};

export const Item = ({ item, isSelected, selectItem }: ItemProps) => {
  return (
    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <input type='checkbox' id={item} checked={isSelected} onChange={() => selectItem(item)} />
      <label>{item}</label>
    </li>
  );
};
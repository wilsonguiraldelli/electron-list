import './Columns.styles.css';

type SideColumnProps = {
	children: React.ReactNode;
}

const SideColumn = ({ children }: SideColumnProps) => {
	return (
		<ul className="side-column">
			{children}
		</ul>
	)
}

type ButtonsColumnProps = {
	children: React.ReactNode;
}

const ButtonsColumn = ({ children }: ButtonsColumnProps) => {
	return (
		<ul className="buttons-column">
			{children}
		</ul>
	)
}

export { SideColumn, ButtonsColumn };
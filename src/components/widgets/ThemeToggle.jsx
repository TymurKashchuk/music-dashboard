import { useDispatch, useSelector } from 'react-redux';
import { Button } from '../../design-system';
import { selectTheme, toggleTheme } from '../../store/slices/themeSlice.js';

function ThemeToggle() {
    const theme = useSelector(selectTheme);
    const dispatch = useDispatch();

    return (
        <Button
            variant="secondary"
            onClick={() => dispatch(toggleTheme())}
        >
            {theme === 'dark' ? 'Світла тема' : 'Темна тема'}
        </Button>
    );
}

export default ThemeToggle;

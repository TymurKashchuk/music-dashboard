import { useDispatch, useSelector } from 'react-redux';
import { Button, Card } from '../../design-system';
import { selectViewMode, toggleViewMode } from '../../store/slices/uiSlice.js';

function ViewToggle() {
    const viewMode = useSelector(selectViewMode);
    const dispatch = useDispatch();
    const isCompact = viewMode === 'compact';

    return (
        <Card>
            <h3>Режим списку треків</h3>
            <p className="widget-desc">
                Поточний вигляд: <strong>{isCompact ? 'Компактний' : 'Зручний'}</strong>
            </p>

            <div className="toggle-box">
                <Button
                    variant="primary"
                    onClick={() => dispatch(toggleViewMode())}
                >
                    {isCompact ? 'Перемкнути на зручний' : 'Перемкнути на компактний'}
                </Button>
            </div>
        </Card>
    );
}

export default ViewToggle;

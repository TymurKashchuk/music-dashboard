import { useState } from 'react';
import { Button, Card } from '../../design-system';

function Counter({ initialValue = 0, title = 'Лічильник прослуховувань' }) {
    const [count, setCount] = useState(initialValue);

    function handleIncrement() {
        setCount((prev) => prev + 1);
    }

    function handleDecrement() {
        setCount((prev) => Math.max(0, prev - 1));
    }

    function handleReset() {
        setCount(initialValue);
    }

    return (
        <Card>
            <h3>{title}</h3>
            <p className="widget-desc">Локальний стан через useState</p>

            <div className="counter-box">
                <span className="counter-value">{count}</span>

                <div className="counter-buttons">
                    <Button
                        size="sm"
                        onClick={handleDecrement}
                        disabled={count === 0}
                        aria-label="Зменшити"
                    >
                        −
                    </Button>
                    <Button
                        size="sm"
                        onClick={handleReset}
                        disabled={count === initialValue}
                    >
                        Скинути
                    </Button>
                    <Button
                        size="sm"
                        onClick={handleIncrement}
                        aria-label="Збільшити"
                    >
                        +
                    </Button>
                </div>
            </div>
        </Card>
    );
}

export default Counter;

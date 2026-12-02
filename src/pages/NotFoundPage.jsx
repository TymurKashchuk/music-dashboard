import { Link } from 'react-router-dom';
import { Button, StatusMessage } from '../design-system';

function NotFoundPage() {
    return (
        <StatusMessage
            status="error"
            title="404 — Сторінку не знайдено"
            description="Такої адреси не існує або запитаний ресурс було переміщено."
            action={
                <Button as={Link} to="/" variant="secondary">
                    Повернутися на головну
                </Button>
            }
        />
    );
}

export default NotFoundPage;

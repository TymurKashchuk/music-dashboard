import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Badge, Button, Card, StatusMessage } from '../design-system';
import { useTrack } from '../hooks/useTracks.js';
import { formatDuration } from '../utils/formatters.js';
import { HeartIcon } from '../assets/icons.jsx';
import { selectFavoriteIds, toggleFavorite } from '../store/slices/favoritesSlice.js';

function TrackDetailsPage() {
    const { id } = useParams();
    const { track, isLoading, isError, isEmpty, isSuccess, error } = useTrack(id);
    const dispatch = useDispatch();
    const favoriteIds = useSelector(selectFavoriteIds);
    const isFavorite = track ? favoriteIds.includes(String(track.id)) : false;

    return (
        <div className="track-details-container">
            <div className="details-nav">
                <Link to="/" className="btn-back">
                    Назад до дашборду
                </Link>
            </div>

            {isLoading && (
                <StatusMessage
                    status="loading"
                    title={`Завантаження інформації про трек #${id}...`}
                />
            )}

            {isError && (
                <StatusMessage
                    status="error"
                    title={`Помилка завантаження: ${error}`}
                    description="Перевірте правильність ID та з'єднання з Інтернетом."
                />
            )}

            {isEmpty && (
                <StatusMessage
                    status="error"
                    title={`Трек з ID «${id}» не знайдено у базі Jamendo.`}
                    description="Можливо, трек було видалено або ID вказано з помилкою."
                    action={
                        <Button as={Link} to="/" variant="secondary">
                            Повернутися до списку
                        </Button>
                    }
                />
            )}

            {isSuccess && track && (
                <Card className="track-details-card">
                    <div className="track-details-header">
                        {track.image && (
                            <img
                                src={track.image}
                                alt={track.title}
                                className="track-details-cover"
                            />
                        )}

                        <div className="track-details-info">
                            <Badge size="md">{track.genre}</Badge>
                            <h2 className="track-details-title">{track.title}</h2>
                            <p className="track-details-artist">
                                Виконавець: <strong>{track.artist}</strong>
                            </p>
                            <p className="track-details-meta">
                                Альбом: <strong>{track.album}</strong>
                            </p>
                            <p className="track-details-meta">
                                Тривалість: <strong>{formatDuration(track.duration)}</strong>
                            </p>
                            <p className="track-details-meta">
                                Дата релізу: <strong>{track.releaseDate}</strong>
                            </p>
                        </div>
                    </div>

                    {track.audio && (
                        <Card variant="subtle" padding="sm">
                            <h4 className="track-player-heading">Прослухати трек:</h4>
                            <audio controls src={track.audio} className="track-audio-element">
                                Ваш браузер не підтримує аудіоплеєр.
                            </audio>
                        </Card>
                    )}

                    <div className="track-details-actions">
                        <Button
                            variant="secondary"
                            active={isFavorite}
                            onClick={() => dispatch(toggleFavorite(track.id))}
                        >
                            <HeartIcon filled={isFavorite} />
                            <span>{isFavorite ? 'В обраному' : 'Додати в обране'}</span>
                        </Button>

                        {track.audiodownload && (
                            <Button
                                as="a"
                                href={track.audiodownload}
                                target="_blank"
                                rel="noreferrer"
                                variant="primary"
                            >
                                Завантажити MP3
                            </Button>
                        )}

                        {track.shareUrl && (
                            <Button
                                as="a"
                                href={track.shareUrl}
                                target="_blank"
                                rel="noreferrer"
                                variant="secondary"
                            >
                                Сторінка на Jamendo
                            </Button>
                        )}
                    </div>
                </Card>
            )}
        </div>
    );
}

export default TrackDetailsPage;

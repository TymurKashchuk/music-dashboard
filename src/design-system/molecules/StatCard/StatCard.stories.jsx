import StatCard from './StatCard.jsx';
import { TracksIcon, ArtistIcon } from '../../../assets/icons.jsx';

export default {
    title: 'Design System/Molecules/StatCard',
    component: StatCard,
    tags: ['autodocs'],
};

export const Default = {
    args: {
        title: 'Усього треків',
        value: 20,
        meta: 'Реальні дані Jamendo',
        badge: 'API',
        icon: <TracksIcon />,
    },
};

export const TopArtist = {
    args: {
        title: 'Топ-виконавець',
        value: 'Loyalty Freak Music',
        meta: '3 треки у вибірці',
        badge: 'Лідер',
        icon: <ArtistIcon />,
    },
};

export const LoadingState = {
    args: {
        title: 'Усього треків',
        value: '...',
        meta: 'Очікування відповіді',
        badge: 'API',
        icon: <TracksIcon />,
    },
};

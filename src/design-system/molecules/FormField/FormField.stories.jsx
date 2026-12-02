import FormField from './FormField.jsx';
import Input from '../../atoms/Input/Input.jsx';
import Select from '../../atoms/Select/Select.jsx';

export default {
    title: 'Design System/Molecules/FormField',
    component: FormField,
    tags: ['autodocs'],
};

export const WithInput = {
    args: {
        label: 'Пошук треку:',
        htmlFor: 'story-search',
        children: <Input id="story-search" placeholder="Введіть назву треку..." />,
    },
};

export const WithError = {
    args: {
        label: 'Пошук треку:',
        htmlFor: 'story-search-error',
        error: 'Заборонені спецсимволи (<, >, {, })',
        children: <Input id="story-search-error" defaultValue="test<>" error />,
    },
};

export const WithSelect = {
    args: {
        label: 'Жанр:',
        htmlFor: 'story-genre',
        children: (
            <Select
                id="story-genre"
                options={[
                    { value: 'all', label: 'Усі жанри' },
                    { value: 'electronic', label: 'Electronic' },
                    { value: 'rock', label: 'Rock' },
                ]}
            />
        ),
    },
};

import FormField from './FormField.jsx';
import Input from '../../atoms/Input/Input.jsx';
import Select from '../../atoms/Select/Select.jsx';

export default {
    title: 'Design System/Molecules/FormField',
    component: FormField,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Молекула поля форми, яка обʼєднує підпис (`label`), довільний контрол (`Input` або `Select`) і повідомлення про помилку валідації.',
            },
        },
    },
    argTypes: {
        label: {
            control: 'text',
            description: 'Текст заголовка поля над елементом вводу.',
        },
        htmlFor: {
            control: 'text',
            description: 'Ідентифікатор контрола для звʼязку `<label>` із полем вводу.',
        },
        error: {
            control: 'text',
            description: 'Текст помилки валідації, який відображається під полем з `role="alert"`.',
        },
        children: {
            control: false,
            description: 'Елемент керування всередині обгортки (`Input` або `Select`).',
        },
    },
};

export const WithInput = {
    args: {
        label: 'Пошук треку:',
        htmlFor: 'story-search',
        children: <Input id="story-search" placeholder="Введіть назву треку..." />,
    },
    parameters: {
        docs: {
            description: {
                story: 'Поле форми з текстовим інпутом.',
            },
        },
    },
};

export const WithError = {
    args: {
        label: 'Пошук треку:',
        htmlFor: 'story-search-error',
        error: 'Заборонені спецсимволи (<, >, {, })',
        children: <Input id="story-search-error" defaultValue="test<>" error />,
    },
    parameters: {
        docs: {
            description: {
                story: 'Відображення помилки валідації під полем вводу.',
            },
        },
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
    parameters: {
        docs: {
            description: {
                story: 'Комбінація `FormField` із випадаючим списком `Select`.',
            },
        },
    },
};

import React from 'react';
import { render, screen } from '@testing-library/react';
import CreatureButtonBar from './CreatureButtonBar';

jest.mock('../RenderFunctions', () => ({}));

beforeEach(() => {
    const bar = document.createElement('div');
    bar.id = 'io_bar';
    document.body.appendChild(bar);
});

afterEach(() => {
    document.getElementById('io_bar').remove();
});

test('shows the number of each name already in the encounter', () => {
    const encounter = {creatures: [
        {name: 'Wolf', token: 'A'},
        {name: 'Scout'},
        {name: 'Wolf', token: 'B', dead: true}
    ]};
    render(<CreatureButtonBar encounter={encounter}/>);

    expect(screen.getByRole('status')).toHaveTextContent('2 × Wolf, 1 × Scout');
});

test('updates counts when the same encounter changes and hides an empty summary', () => {
    const encounter = {creatures: []};
    const {rerender} = render(<CreatureButtonBar encounter={encounter}/>);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    encounter.creatures.push({name: 'Guard'}, {name: 'Guard'});
    rerender(<CreatureButtonBar encounter={encounter}/>);
    expect(screen.getByRole('status')).toHaveTextContent('2 × Guard');

    encounter.creatures.pop();
    rerender(<CreatureButtonBar encounter={encounter}/>);
    expect(screen.getByRole('status')).toHaveTextContent('1 × Guard');

    encounter.creatures.pop();
    rerender(<CreatureButtonBar encounter={encounter}/>);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

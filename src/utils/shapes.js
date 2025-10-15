const shapes = ['circle', 'square', 'hexagon', 'triangle']

function nextShape(shape)
{
    return shapes[(shapes.indexOf(shape) + 1 ) % shapes.length]
}

export { shapes, nextShape }
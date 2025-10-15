const colors = ['#0000CC', 'navy', 'darkred', '#990000', 'darkgreen', 'forestgreen', '#6600CC', '#990099', 'teal', 'darkorange']
function nextColor(color)
{
    return colors[(colors.indexOf(color) + 1 ) % colors.length]
}

export { colors, nextColor }
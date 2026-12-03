// Docent tour scripts. Every factual statement here is listed, with its source, in the
// fact-check log (fact_check.md). Keep the two in step when editing.
export const DOCENT_TOURS = [
  {
    id: "tour-light",
    docentName: "Dr. Clara Vance",
    initials: "CV",
    voiceHint: "female-us",
    title: "The Secret Physics of Light",
    shortTitle: "Physics of Light",
    eraSpan: "1665 → 1928",
    routeArc: "Vermeer → Monet → Seurat → Demuth",
    accentHex: "#4f6d82",
    blazerHex: 0x2a394a,
    stops: [
      {
        artworkId: "mp-pearl-earring",
        year: "c. 1665",
        cell: { gx: 0, gz: 1 },
        authenticTell:
          "The pearl has no outline and no hook. Mauritshuis researchers found it is a few touches of translucent and opaque white paint.",
        beats: [
          "Welcome to 'The Secret Physics of Light.' Look for a line marking the bridge of her nose. There isn't one. Vermeer shaped this face with light and shadow instead of outlines.",
          "Now the famous pearl. Researchers at the Mauritshuis found that it has no outline, and no hook to hang it from her ear. It is an illusion, made from a few touches of translucent and opaque white paint.",
          "Vermeer was almost forgotten for two centuries, until a French critic published a study of him in 1866. Six years later, Monet painted the harbour we will look at next.",
        ],
        transition: {
          label: "A forgotten painter, rediscovered",
          walkLine:
            "Nobody handed Vermeer's method down. His name had faded for almost two hundred years before a critic revived it in 1866, just as painters in France were turning to light itself as a subject.",
        },
      },
      {
        artworkId: "mp-impression-sunrise",
        year: "1872",
        cell: { gx: -1, gz: 0 },
        authenticTell:
          "In greyscale the orange sun nearly vanishes. The neurobiologist Margaret Livingstone showed it is almost exactly as bright as the grey sky around it.",
        beats: [
          "Monet painted this view of the harbour at Le Havre in 1872. When it was shown in Paris in 1874, the critic Louis Leroy mocked its title, and the name Impressionism stuck.",
          "Here is the optical secret. The neurobiologist Margaret Livingstone showed that the orange sun is almost exactly as bright as the grey sky around it. In a black and white copy it nearly disappears, which is why, in colour, it seems to shimmer.",
          "Next, a painter who found this approach too instinctive, and tried to turn colour into a system.",
        ],
        transition: {
          label: "Instinct → system",
          walkLine:
            "Georges Seurat built on what the Impressionists had done with light, but he thought their method too intuitive. He turned to the colour theories of the scientists Chevreul and Rood to make it systematic.",
        },
      },
      {
        artworkId: "mp-grande-jatte",
        year: "1884–86",
        cell: { gx: 0, gz: 0 },
        authenticTell:
          "The border of red, orange and blue dots around the edge was added by Seurat himself in 1888–89, after the painting was finished.",
        beats: [
          "Step close, and the figures dissolve into dots and dashes of contrasting colour. Step back, and they form again. Seurat expected the eye to blend them into more brilliant hues.",
          "Look at the very edge of the canvas. Seurat came back to the painting in 1888 and 1889 to add that border of coloured dots, a transition between the picture and its frame.",
          "Our last stop jumps four decades forward, from sunlit French riverbanks to electric light flashing down a rainy city street at night.",
        ],
        transition: {
          label: "Daylight → electric light",
          walkLine:
            "By the 1920s, electric streetlights, glowing theater signs, and speeding traffic had transformed the American night. Charles Demuth turned that urban flash into a geometric portrait.",
        },
      },
      {
        artworkId: "mp-demuth-figure-5",
        year: "1928",
        cell: { gx: 0, gz: -1 },
        authenticTell:
          "The repeating gold number five, the initials W.C.W., and the glowing letters BILL and CARLO form a symbolic portrait of Demuth's friend, the poet William Carlos Williams.",
        beats: [
          "Charles Demuth painted I Saw the Figure 5 in Gold in 1928 as a tribute to his friend, the poet William Carlos Williams, whose poem The Great Figure describes a red fire truck flashing past in the rain.",
          "Notice how Demuth builds modern city light with sharp intersecting beams, glowing white streetlamps, and gold leaf. Instead of depicting his friend's face, he hides his name in the glowing signs: Bill, Carlo, and W.C.W.",
          "That completes our walk, from a few touches of white paint in 1665 to electric city light in 1928. Stay with me as we loop back, or join another docent's tour.",
        ],
        transition: {
          label: "Back to 1665",
          walkLine: "Follow me back through the older galleries to Vermeer, where this tour begins again.",
        },
      },
    ],
  },
  {
    id: "tour-east-west",
    docentName: "Julian Sato",
    initials: "JS",
    voiceHint: "male-us",
    title: "East Meets West: The Floating World",
    shortTitle: "East Meets West",
    eraSpan: "c. 1831 → 1906",
    routeArc: "Hokusai → Whistler → Van Gogh → Monet",
    accentHex: "#6f6250",
    blazerHex: 0x2c2e33,
    stops: [
      {
        artworkId: "mp-great-wave",
        year: "c. 1831",
        cell: { gx: 1, gz: 1 },
        authenticTell:
          "Mount Fuji is the small peak in the distance, beneath the crest of the wave. The series is named for the mountain, not the sea.",
        beats: [
          "Welcome to 'East Meets West.' This print comes from Hokusai's series Thirty-Six Views of Mount Fuji, which he began in 1830, when he was about seventy.",
          "Find the mountain. Fuji is the small peak in the distance, beneath the crest of the wave. The deep blue is itself an import: Prussian blue, a synthetic pigment from Europe that had only recently become affordable in Japan.",
          "So influence was already flowing east. A few decades later, prints like this one began flowing west, to painters in Paris and London.",
        ],
        transition: {
          label: "Edo → London",
          walkLine:
            "The American painter James McNeill Whistler began collecting Japanese woodblock prints in Paris, and carried their cropped, asymmetrical compositions into his own work in London.",
        },
      },
      {
        artworkId: "mp-whistlers-mother",
        year: "1871",
        cell: { gx: 1, gz: 0 },
        authenticTell:
          "The framed picture on the wall is Whistler's own etching, Black Lion Wharf, a view of the Thames made in 1859.",
        beats: [
          "Whistler titled this painting Arrangement in Grey and Black, Number One. The sitter is his mother, but the title points to the arrangement: a profile, a curtain, a framed print.",
          "That framed print is his own etching, Black Lion Wharf, a view of the Thames. Its cropped forms and flattened space show what he had learned from Japanese prints.",
          "Whistler absorbed Japanese design quietly. The next painter, in this same room, announced it outright.",
        ],
        transition: {
          label: "Same source, louder answer",
          walkLine:
            "Whistler and Van Gogh drew on the same source, separately. In Paris, Van Gogh bought some six hundred and sixty Japanese prints, and studied them closely.",
        },
      },
      {
        artworkId: "mp-the-bedroom",
        year: "1889",
        cell: { gx: 1, gz: 0 },
        authenticTell:
          "Van Gogh wrote that the shadows and cast shadows are suppressed, and that the picture is painted in flat tints like Japanese prints.",
        beats: [
          "This is Van Gogh's bedroom in the Yellow House at Arles. He painted three versions. This one dates from 1889.",
          "Look under the bed and the chairs. There are no cast shadows. Van Gogh explained why in a letter to his brother. The shadows are suppressed, he wrote, and it is painted in flat tints like Japanese prints.",
          "He wanted the picture to express utter repose. Our last painter went further, and turned his love of Japanese prints into a garden.",
        ],
        transition: {
          label: "Prints on the wall → a garden",
          walkLine:
            "Claude Monet never went to Japan, but he collected more than two hundred Japanese prints. In 1893 he began a water garden at Giverny, with an arched wooden bridge like the ones in those prints.",
        },
      },
      {
        artworkId: "mp-water-lilies",
        year: "1906",
        cell: { gx: -1, gz: 0 },
        authenticTell:
          "There is no land and no sky, only the water's surface with reflections of trees and clouds.",
        beats: [
          "By 1906 Monet had been painting his water garden for years. This canvas belongs to a group he made between 1903 and 1908.",
          "Notice what is missing. There is no bank, no horizon, and no sky, except as reflections of trees and clouds. The nearly square canvas holds only the surface of the pond.",
          "Historians often link that cropped view, with no horizon, to the Japanese prints on Monet's walls. That completes our walk from Edo to Giverny. Stay with me as we loop back, or join another docent's tour.",
        ],
        transition: {
          label: "Back to Edo",
          walkLine: "Follow me back across the galleries to Hokusai's wave, where this tour begins again.",
        },
      },
    ],
  },
  {
    id: "tour-mirrors",
    docentName: "Prof. Elena Conti",
    initials: "EC",
    voiceHint: "female-gb",
    title: "Mirrors, Perspective & Hidden Eyes",
    shortTitle: "Mirrors & Perspective",
    eraSpan: "1434 → 1656",
    routeArc: "Van Eyck → Leonardo → Raphael → Velázquez",
    accentHex: "#8a4a4a",
    blazerHex: 0x6b3a3a,
    stops: [
      {
        artworkId: "mp-arnolfini-portrait",
        year: "1434",
        cell: { gx: 1, gz: 2 },
        authenticTell:
          "Above the mirror Van Eyck wrote in Latin: Jan van Eyck was here, 1434. The mirror shows two figures in the doorway.",
        beats: [
          "Welcome to 'Mirrors, Perspective and Hidden Eyes.' Jan van Eyck painted this couple in 1434, in oil on an oak panel.",
          "Look at the back wall. The round convex mirror shows the room from behind, with two small figures in the doorway. Above it, in Latin, the painter wrote: Jan van Eyck was here, 1434. Many historians think one of those two figures is Van Eyck himself.",
          "Oil paint, laid on in thin translucent layers, was the great strength of painters in the Netherlands. Over the following decades the technique spread to Italy.",
        ],
        transition: {
          label: "Oil paint reaches Italy",
          walkLine:
            "The old story that one Italian painter learned the secret from Van Eyck in person is a myth. The dates do not fit. Oil painting reached Italy gradually, and by Leonardo's time it allowed the smoky blending known as sfumato.",
        },
      },
      {
        artworkId: "mp-mona-lisa",
        year: "c. 1503–19",
        cell: { gx: 0, gz: 2 },
        authenticTell:
          "Lisa appears to have no eyebrows or lashes. A 2007 scan by Pascal Cotte found traces suggesting Leonardo painted them and that they have since faded or been cleaned away.",
        beats: [
          "This is Leonardo's portrait of Lisa Gherardini, painted in oil on a poplar panel. Look at the corners of the eyes and the mouth. There are no hard edges, only soft transitions. That is sfumato.",
          "People often say she has no eyebrows. A high resolution scan by the engineer Pascal Cotte found evidence that Leonardo did paint eyebrows and lashes, and that they faded, or were removed in later cleaning.",
          "Leonardo was working in Florence when a younger painter arrived to study there. His name was Raphael.",
        ],
        transition: {
          label: "Leonardo → Raphael",
          walkLine:
            "Raphael came to Florence around 1504 and studied Leonardo's work closely. A few years later, in Rome, he is thought to have given the philosopher Plato Leonardo's features.",
        },
      },
      {
        artworkId: "mp-school-of-athens",
        year: "1509–11",
        cell: { gx: 0, gz: 2 },
        authenticTell:
          "The lines of the floor and the vaults meet at a single point between the two central figures, Plato and Aristotle.",
        beats: [
          "Raphael painted this fresco in the Vatican between 1509 and 1511. What you see here is a photograph of the wall, shown smaller than life. The real painting is nearly eight metres wide.",
          "Follow the lines of the pavement and the vaults. They converge on one point, between Plato, pointing up, and Aristotle, gesturing outward. The grand architecture echoes Bramante's designs for the new Saint Peter's.",
          "Perspective pulls the eye into a painted room. Nearly a century and a half later, a Spanish painter used a mirror to pull the viewer in as well.",
        ],
        transition: {
          label: "Van Eyck's mirror in Madrid",
          walkLine:
            "By 1599 the Arnolfini Portrait hung in the royal palace in Madrid. Velázquez, the king's painter and keeper of his pictures, would have known it, and its mirror.",
        },
      },
      {
        artworkId: "mp-las-meninas",
        year: "1656",
        cell: { gx: 0, gz: 1 },
        authenticTell:
          "The mirror on the back wall shows King Philip IV and Queen Mariana. Whether it reflects the couple in person or the canvas Velázquez is painting is still debated.",
        beats: [
          "Velázquez painted this in 1656, in the royal palace in Madrid. He stands at the left with brush and palette, before a canvas whose front we cannot see.",
          "On the back wall is a mirror showing King Philip the Fourth and Queen Mariana. The usual reading is that they stand where you are standing. Some scholars argue that the mirror reflects the hidden canvas instead.",
          "In Bruges and in Madrid, two centuries apart, a painter used a mirror to show what lies outside the picture. Stay with me as we loop back, or join another docent's tour.",
        ],
        transition: {
          label: "Back to 1434",
          walkLine: "Follow me back to the Arnolfini Portrait, where this tour begins again.",
        },
      },
    ],
  },
  {
    id: "tour-night",
    docentName: "Marcus Thorne",
    initials: "MT",
    voiceHint: "male-gb",
    title: "Night Skies, Rebels & Inner Worlds",
    shortTitle: "Night & Inner Worlds",
    eraSpan: "c. 1818 → 1923",
    routeArc: "Friedrich → Van Gogh → Kandinsky",
    accentHex: "#5b5370",
    blazerHex: 0x4e3c34,
    stops: [
      {
        artworkId: "mp-wanderer-fog",
        year: "c. 1818",
        cell: { gx: -1, gz: 1 },
        authenticTell:
          "The figure is seen from behind, a device called a Rückenfigur. We look with him rather than at him.",
        beats: [
          "Welcome to 'Night Skies, Rebels and Inner Worlds.' We begin in daylight, with Caspar David Friedrich, around 1818.",
          "The man has his back to us. This is called a Rückenfigur, a figure seen from behind, and it invites you to share his view. The rocks are based on sketches Friedrich made in the Elbe Sandstone Mountains.",
          "After Friedrich died in 1840 his work fell into obscurity. It was widely rediscovered only at an exhibition in Berlin in 1906. So our next painter is not his pupil. What they share is an idea: that a landscape can show a state of mind.",
        ],
        transition: {
          label: "Not a lineage, a shared idea",
          walkLine:
            "This is not a story of direct influence. Friedrich's work was largely forgotten by the 1880s. What connects the two painters is the subject, nature painted as feeling. Van Gogh took it into the night.",
        },
      },
      {
        artworkId: "mp-cafe-terrace",
        year: "1888",
        cell: { gx: -1, gz: -1 },
        authenticTell:
          "Van Gogh wrote to his sister that this is a night picture without black in it, done with blue, violet, green and lemon-yellow.",
        beats: [
          "In September 1888 Van Gogh set up his easel at night on the Place du Forum in Arles, and painted this café on the spot.",
          "He described it to his sister Willemien as a night picture without black in it, done with nothing but beautiful blue and violet and green, and lemon-yellow. Look for black. You will find dark blues and violets instead.",
          "He added that it amused him enormously to paint the night right on the spot. The picture beside it was made very differently.",
        ],
        transition: {
          label: "On the spot → from memory",
          walkLine:
            "A year later Van Gogh was in the asylum at Saint-Rémy. He was not allowed to paint in his bedroom, so he studied the view from its window before dawn, and painted it afterwards in a studio downstairs.",
        },
      },
      {
        artworkId: "mp-starry-night",
        year: "1889",
        cell: { gx: -1, gz: -1 },
        authenticTell:
          "The moon is painted as a crescent. Astronomical records indicate the real moon that June was gibbous, so the shape was Van Gogh's choice.",
        beats: [
          "The Starry Night dates from June 1889. The view is based on what Van Gogh saw from his east-facing window, but he painted it by day, from memory.",
          "Look at the moon in the upper right: a crescent with a glowing halo. Astronomers have worked out that the real moon that month was gibbous, more than half full. Van Gogh changed it.",
          "So this is observation reshaped by imagination. Our last painter took the next step, and left out the visible world altogether.",
        ],
        transition: {
          label: "Monet's haystack and Kandinsky",
          walkLine:
            "In the 1890s a young lawyer in Moscow, Wassily Kandinsky, stood before one of Monet's haystack paintings and could not recognise the subject. The picture gripped him anyway, and he began to doubt that a painting needed an object at all. One canvas from that series, Stacks of Wheat, hangs in our Impressionism gallery.",
        },
      },
      {
        artworkId: "mp-composition-8",
        year: "1923",
        cell: { gx: 1, gz: -1 },
        authenticTell:
          "The large black circle with a violet centre and a pink halo, upper left, is the heaviest form in the picture. Everything else is circles, triangles, lines and grids.",
        beats: [
          "Kandinsky gave up law, moved to Munich to study art, and in 1923, soon after joining the Bauhaus, painted Composition Eight.",
          "There is no landscape here and no object, only circles, triangles, lines and grids. The large black circle in the upper left, with its violet centre and pink halo, anchors the rest.",
          "Kandinsky often compared painting to music, and the title Composition borrows a musical word. Thank you for walking with me from Friedrich's mist to here. Stay with me as we loop back, or join another docent's tour.",
        ],
        transition: {
          label: "Back to 1818",
          walkLine: "Follow me back to Friedrich's wanderer, where this tour begins again.",
        },
      },
    ],
  },
];

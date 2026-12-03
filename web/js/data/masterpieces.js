// Catalogue data for the 87 locally stored works spanning c. 45,500 BCE to 2026 CE.
// widthCm / heightCm are the holding institution's published dimensions (or exhibition scale for cave/mural/digital studies).
// imageAspect (pixel width / height of the local file) keeps the hung canvas undistorted.
// sector (0..5) = World Sector; ring (0..10) = Era Ring along Time Z (+90m = 45,000 BCE -> -90m = 2026).
// connections[] records documented, verifiable art-historical lineages to other works in the core collection.
export const MASTERPIECES = [
  {
    "id": "mp-starry-night",
    "localPath": "./assets/masterpieces/starry-night.jpg",
    "imageAspect": 1.2636,
    "title": "The Starry Night",
    "artist": "Vincent van Gogh",
    "date": "1889",
    "medium": "Oil on canvas",
    "widthCm": 92.1,
    "heightCm": 73.7,
    "collection": "The Museum of Modern Art, New York",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "description": "Painted in June 1889 at the asylum in Saint-Rémy. The view is based on what Van Gogh saw from his east-facing bedroom window, but he painted it by day, from memory, in a ground-floor studio.",
    "sector": 2,
    "ring": 7,
    "connections": [
      {
        "targetId": "mp-night-watch",
        "dir": "in",
        "label": "Rembrandt's nocturnal glow",
        "note": "Van Gogh praised Rembrandt's visionary light and imagination in his Arles letters, channeling that nocturnal luminosity into the swirling sky of The Starry Night."
      },
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "Hokusai's curling wave energy",
        "note": "Nine months before painting The Starry Night, Van Gogh wrote to Theo marveling at the claw-like curling power of Hokusai's Great Wave."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "in",
        "label": "Delacroix's expressive blues & yellows",
        "note": "In letters from Arles and Saint-Rémy, Van Gogh repeatedly invoked Delacroix's symbolic use of Prussian blue and golden yellow to charge night skies with emotion."
      },
      {
        "targetId": "mp-gauguin-day-of-the-god",
        "dir": "in",
        "label": "Gauguin's call to imagination",
        "note": "Echoing Gauguin's advice during their Arles collaboration to paint from memory and feeling rather than directly before nature, Van Gogh invented this night sky in his studio."
      },
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "in",
        "label": "Antwerp study of Rubens's colour",
        "note": "Visiting Antwerp in 1885, Van Gogh marveled at Rubens's fearless primary colour chords and expressive brushwork, loosening his dark Dutch palette forever."
      },
      {
        "targetId": "mp-the-kiss",
        "dir": "out",
        "label": "Van Gogh in Vienna (1903)",
        "note": "Gustav Klimt discovered Van Gogh's heavily brushed canvases at the 1903 Vienna Secession exhibition, drawing on their dense, rhythmic mosaic-like surfaces."
      },
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "out",
        "label": "Mondrian's 1908–09 breakthrough",
        "note": "Before moving to Paris, Mondrian painted intensely expressive red trees and windmills (1908–09) directly inspired by Van Gogh's vibrating brushwork and non-naturalistic colour."
      },
      {
        "targetId": "mp-composition-8",
        "dir": "out",
        "label": "Expressive colour → Blue Rider",
        "note": "Kandinsky studied Van Gogh's exhibitions in Munich and Paris, absorbing his conviction that intense colour and swirling line express inner spiritual emotion."
      },
      {
        "targetId": "mp-klee-senecio",
        "dir": "out",
        "label": "Studied by Klee in Munich (1908)",
        "note": "Paul Klee encountered Van Gogh's exhibitions in Munich in 1908, noting in his diary the gripping emotional urgency and graphic energy of Van Gogh's lines."
      }
    ]
  },
  {
    "id": "mp-grande-jatte",
    "localPath": "./assets/masterpieces/grande-jatte.jpg",
    "imageAspect": 1.4925,
    "title": "A Sunday on La Grande Jatte — 1884",
    "artist": "Georges Seurat",
    "date": "1884–86, border added 1888–89",
    "medium": "Oil on canvas",
    "widthCm": 308.1,
    "heightCm": 207.5,
    "collection": "Art Institute of Chicago",
    "frameStyle": "float-maple",
    "isFlagship": true,
    "description": "Seurat's largest painting shows Parisians at leisure on an island in the Seine. He applied small dots and dashes of contrasting colour, expecting the eye to blend them into more brilliant hues, and later added the painted border.",
    "connections": [
      {
        "targetId": "mp-impression-sunrise",
        "dir": "in",
        "label": "Built on Impressionism",
        "note": "Seurat systematised the Impressionists' intuitive colour with the optical theories of Chevreul and Rood."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "in",
        "label": "Delacroix's Saint-Sulpice murals",
        "note": "Seurat systematically analyzed Delacroix's complementary colour pairings in Saint-Sulpice in 1881, turning Delacroix's intuitive flochetage into divisionist science."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "in",
        "label": "Renoir's sunlit Seine leisure",
        "note": "Seurat admired Renoir's radiant colour and modern riverside scenes, reimagining that spontaneous Impressionist leisure as a timeless geometric frieze."
      },
      {
        "targetId": "mp-ingres-grande-odalisque",
        "dir": "in",
        "label": "Ingres's poised silhouettes via Lehmann",
        "note": "Trained by Ingres's pupil Henri Lehmann, Seurat froze modern Parisian strollers into crisp, sculptural profiles uniting Ingres's classical order with optical colour science."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "in",
        "label": "Senior Impressionist ally (1886)",
        "note": "Pissarro championed young Seurat when older Impressionists balked, bringing La Grande Jatte into the 1886 Impressionist exhibition and briefly adopting Pointillism himself."
      },
      {
        "targetId": "mp-vangogh-self-portrait",
        "dir": "out",
        "label": "Van Gogh's Paris response",
        "note": "Van Gogh painted his 1887 self-portrait in direct response to Seurat's pointillist dashes."
      },
      {
        "targetId": "mp-signac-les-andelys",
        "dir": "out",
        "label": "Neo-Impressionist circle",
        "note": "Paul Signac adopted Seurat's divisionist method in 1886 and carried its theory to a younger generation."
      },
      {
        "targetId": "mp-cafe-terrace",
        "dir": "out",
        "label": "Complementary night contrasts",
        "note": "Fresh from Paris in 1888, Van Gogh applied Seurat's complementary-colour laws—pitting glowing orange-yellow gaslight against deep blue night sky without black."
      },
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "out",
        "label": "Pointillism → Dutch Luminism",
        "note": "Before moving to Paris, Mondrian passed through a 1908–09 Pointillist and Luminist phase inspired by Seurat and Signac, breaking nature into pure primary touches."
      }
    ],
    "sector": 1,
    "ring": 6
  },
  {
    "id": "mp-mona-lisa",
    "localPath": "./assets/masterpieces/mona-lisa.jpg",
    "imageAspect": 0.6709,
    "title": "Mona Lisa (La Gioconda)",
    "artist": "Leonardo da Vinci",
    "date": "c. 1503–19",
    "medium": "Oil on poplar panel",
    "widthCm": 53,
    "heightCm": 77,
    "collection": "Musée du Louvre, Paris",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Leonardo's portrait of Lisa Gherardini, painted in thin oil glazes with the soft, smoky transitions known as sfumato. A 2007 high-resolution scan found traces suggesting that eyebrows and lashes were originally painted.",
    "connections": [
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "in",
        "label": "Return to nature",
        "note": "In his notebooks, Leonardo singled out Giotto as the painter who broke with medieval convention by studying nature directly."
      },
      {
        "targetId": "mp-arnolfini-portrait",
        "dir": "in",
        "label": "Northern oil glazing → sfumato",
        "note": "Leonardo built the Mona Lisa's luminous depth using thin, translucent oil glazes descended from the Netherlandish panel technique perfected by Van Eyck."
      },
      {
        "targetId": "mp-birth-of-venus",
        "dir": "in",
        "label": "Florentine rival & peer",
        "note": "Leonardo knew Botticelli from their Florentine years around Verrocchio's workshop, contrasting his own atmospheric sfumato with Botticelli's crisp linear style."
      },
      {
        "targetId": "mp-masaccio-tribute-money",
        "dir": "in",
        "label": "Leonardo praised Masaccio",
        "note": "In his notebooks, Leonardo singled out Masaccio as the true renewer of Italian painting for observing natural shadow and atmospheric mountain recession."
      },
      {
        "targetId": "mp-school-of-athens",
        "dir": "out",
        "label": "Studied by Raphael",
        "note": "Raphael arrived in Florence around 1504, studied Leonardo closely, and is thought to have given Plato Leonardo's features."
      },
      {
        "targetId": "mp-durer-self-portrait",
        "dir": "out",
        "label": "Dürer's Six Knots after Leonardo",
        "note": "Around 1506–07 in Venice, Dürer cut six intricate woodcut Knots after engravings from Leonardo's circle and pursued the same mathematical studies of human proportion."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "out",
        "label": "Rembrandt sketched Leonardo",
        "note": "In 1634–35 Rembrandt made red-chalk studies after Leonardo's Last Supper, adapting Leonardo's dramatic chiaroscuro and expressive gesture in Amsterdam."
      },
      {
        "targetId": "mp-caravaggio-calling-matthew",
        "dir": "out",
        "label": "Milanese chiaroscuro → tenebrism",
        "note": "Trained in Milan—where Leonardo's legacy dominated Lombard art—Caravaggio pushed Leonardo's subtle chiaroscuro into stark, spotlighted Baroque tenebrism."
      }
    ],
    "sector": 3,
    "ring": 3
  },
  {
    "id": "mp-demuth-figure-5",
    "localPath": "./assets/masterpieces/demuth-figure-5.jpg",
    "imageAspect": 0.8279,
    "title": "I Saw the Figure 5 in Gold",
    "artist": "Charles Demuth",
    "date": "1928",
    "medium": "Oil, graphite, ink, and gold leaf on paperboard",
    "widthCm": 76.2,
    "heightCm": 90.2,
    "collection": "The Metropolitan Museum of Art, New York",
    "credit": "The Metropolitan Museum of Art (Open Access)",
    "license": "CC0 1.0 (Public Domain)",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "description": "A symbolic portrait of Demuth's friend, the poet William Carlos Williams, inspired by his poem 'The Great Figure.' Repeating gold numerals flash out of the dark urban night alongside electric streetlamps and the red flank of a racing fire engine.",
    "sector": 0,
    "ring": 8,
    "connections": [
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "From Cézanne's facets to Precisionism",
        "note": "Demuth built his early modernist style on Cézanne's overlapping spatial planes before sharpening them into the prismatic beams of I Saw the Figure 5 in Gold."
      },
      {
        "targetId": "mp-gris-picasso",
        "dir": "in",
        "label": "Paris Cubism → American Precisionism",
        "note": "Exposed to Cubism in Paris (1912–14) and New York, Demuth combined Cubist faceted planes with Futurist speed to turn a fire engine into a geometric portrait."
      },
      {
        "targetId": "mp-stella-brooklyn-bridge",
        "dir": "in",
        "label": "New York Precisionist circle",
        "note": "Moving in the same 1920s New York modernist circles as Joseph Stella, Demuth shared his fascination with electric night light, urban speed, and crisp geometric beams."
      },
      {
        "targetId": "mp-duchamp-fountain-1917",
        "dir": "in",
        "label": "Defended Fountain in 1917",
        "note": "A close ally of Duchamp who helped champion Fountain in 1917, Demuth brought conceptual wordplay and cool machine-age irony into I Saw the Figure 5 in Gold."
      }
    ]
  },
  {
    "id": "mp-pearl-earring",
    "localPath": "./assets/masterpieces/pearl-earring.jpg",
    "imageAspect": 0.8443,
    "title": "Girl with a Pearl Earring",
    "artist": "Johannes Vermeer",
    "date": "c. 1665",
    "medium": "Oil on canvas",
    "widthCm": 39,
    "heightCm": 44.5,
    "collection": "Mauritshuis, The Hague",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "A tronie: a study of a head rather than a portrait of a named sitter. Research at the Mauritshuis found that the pearl has no outline and no hook; it is a few touches of translucent and opaque white paint.",
    "sector": 2,
    "ring": 4,
    "connections": [
      {
        "targetId": "mp-arnolfini-portrait",
        "dir": "in",
        "label": "Netherlandish mastery of light",
        "note": "Vermeer's quiet, luminous oil glazes descend from the Low Countries tradition of acute optical observation inaugurated by Jan van Eyck."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "in",
        "label": "Rembrandt's pupil in Delft",
        "note": "Rembrandt's finest student, Carel Fabritius, settled in Delft around 1650, transmitting dramatic Dutch light-and-shadow mastery directly into Vermeer's immediate circle."
      },
      {
        "targetId": "mp-caravaggio-calling-matthew",
        "dir": "in",
        "label": "Caravaggist roots in Delft",
        "note": "Before distilling his cool daylight interiors, Vermeer began in the orbit of the Utrecht Caravaggisti, retaining their quiet focus on light raking across figures in dark rooms."
      },
      {
        "targetId": "mp-great-wave",
        "dir": "out",
        "label": "VOC prints & Prussian blue",
        "note": "Through Dutch trade at Dejima, European optics and Berlin blue pigment reached Edo printmakers including Hokusai."
      },
      {
        "targetId": "mp-cafe-terrace",
        "dir": "out",
        "label": "Vermeer's blue & lemon-yellow",
        "note": "Two months before painting Café Terrace at Night, Van Gogh wrote to Émile Bernard (July 1888) marveling at Vermeer's palette of 'blue, lemon yellow, pearl grey, black, white.'"
      }
    ]
  },
  {
    "id": "mp-the-kiss",
    "localPath": "./assets/masterpieces/the-kiss.jpg",
    "imageAspect": 0.9969,
    "title": "The Kiss",
    "artist": "Gustav Klimt",
    "date": "1907–08",
    "medium": "Oil, gold leaf, silver and platinum on canvas",
    "widthCm": 180,
    "heightCm": 180,
    "collection": "Österreichische Galerie Belvedere, Vienna",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "Painted during Klimt's Golden Period and bought by the Austrian state when it was first shown in 1908. The gilded surface recalls the Byzantine mosaics Klimt had studied in Ravenna.",
    "sector": 2,
    "ring": 7,
    "connections": [
      {
        "targetId": "mp-korin-irises",
        "dir": "in",
        "label": "Rinpa gold-leaf patterning",
        "note": "Klimt collected East Asian art in Vienna; his gilded flat ornament echoes the Rinpa school’s gold-leaf screens."
      },
      {
        "targetId": "mp-ravenna-theodora",
        "dir": "in",
        "label": "Inspired by Ravenna's gold mosaics",
        "note": "Klimt visited San Vitale in Ravenna twice in 1903, drawing his flattened gold-leaf surfaces straight from Byzantine mosaic art."
      },
      {
        "targetId": "mp-whistlers-mother",
        "dir": "in",
        "label": "Whistler at the Vienna Secession",
        "note": "As president of the Vienna Secession, Klimt exhibited Whistler's subtle, flattened portraits in Vienna, absorbing their poised decorative balance."
      },
      {
        "targetId": "mp-starry-night",
        "dir": "in",
        "label": "Studied Van Gogh in Vienna (1903)",
        "note": "Seeing Van Gogh's paintings at the 1903 Vienna Secession show energized Klimt's brushwork and dense, vibrating decorative patterning."
      },
      {
        "targetId": "mp-monet-wheatstacks",
        "dir": "in",
        "label": "1903 Vienna Impressionist survey",
        "note": "The 1903 Vienna Secession exhibition introduced Klimt to Monet's shimmering colour fields, influencing both his square format and mosaic-like dabs of paint."
      },
      {
        "targetId": "mp-water-lilies",
        "dir": "in",
        "label": "Monet's square shimmering surfaces",
        "note": "Klimt admired Monet's late Impressionist canvases, sharing the square format and horizonless field of shimmering colour dabs in his Golden Period."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "in",
        "label": "Encountered Matisse's Fauvism",
        "note": "Alongside Van Gogh and Monet, Matisse's liberated Fauvist colour—seen by Klimt in Paris and Vienna—helped push Klimt toward bolder chromatic contrasts."
      }
    ]
  },
  {
    "id": "mp-great-wave",
    "localPath": "./assets/masterpieces/great-wave.jpg",
    "imageAspect": 1.4581,
    "title": "Under the Wave off Kanagawa (The Great Wave)",
    "artist": "Katsushika Hokusai",
    "date": "1830/33",
    "medium": "Colour woodblock print",
    "widthCm": 37.6,
    "heightCm": 25.4,
    "collection": "Art Institute of Chicago",
    "frameStyle": "warm-oak",
    "isPrint": true,
    "isFlagship": true,
    "description": "From the series Thirty-Six Views of Mount Fuji, begun in 1830 when Hokusai was about seventy. A small Mount Fuji sits in the distance beneath the crest of the wave. The series made heavy use of Prussian blue, then newly affordable in Japan via Dutch trade.",
    "connections": [
      {
        "targetId": "mp-night-watch",
        "dir": "in",
        "label": "Dutch trade at Dejima",
        "note": "Dutch VOC merchants at Nagasaki introduced European perspective engravings and synthetic Prussian blue pigment into Edo Japan."
      },
      {
        "targetId": "mp-pearl-earring",
        "dir": "in",
        "label": "European optics via Nagasaki",
        "note": "Hokusai studied Dutch copperplate prints imported via Dejima, fusing Western low horizons with Japanese design."
      },
      {
        "targetId": "mp-tohaku-pine-trees",
        "dir": "in",
        "label": "Japanese mastery of void",
        "note": "Hokusai’s bold asymmetrical silhouette against empty sky draws on centuries of Japanese ink-wash spatial design epitomised by Tōhaku."
      },
      {
        "targetId": "mp-korin-irises",
        "dir": "in",
        "label": "Edo decorative abstraction",
        "note": "Hokusai's crisp graphic wave silhouettes draw on an Edo visual culture deeply shaped by Ogata Kōrin's stylized Rinpa wave and nature designs."
      },
      {
        "targetId": "mp-whistlers-mother",
        "dir": "out",
        "label": "Japonisme in London",
        "note": "Whistler collected Japanese prints in Paris and brought their cropped, asymmetrical design into his London work."
      },
      {
        "targetId": "mp-water-lilies",
        "dir": "out",
        "label": "Monet's print collection",
        "note": "Monet collected more than two hundred Japanese prints, whose high horizons and cropped space shaped his Giverny ponds."
      },
      {
        "targetId": "mp-cassatt-childs-bath",
        "dir": "out",
        "label": "1890 Paris woodblock show",
        "note": "Mary Cassatt saw the landmark 1890 École des Beaux-Arts exhibition of Japanese prints and adopted their steep overhead vantage and bold contours."
      },
      {
        "targetId": "mp-hiroshige-plum-garden",
        "dir": "out",
        "label": "Launched Edo landscape prints",
        "note": "The runaway success of Hokusai's Thirty-Six Views of Mount Fuji (1830–33) and its synthetic Prussian blue launched Edo's landscape-print boom, inspiring Hiroshige's great series."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "out",
        "label": "Early Paris Japonisme (1860s)",
        "note": "Manet collected Japanese woodblock prints by the 1860s—even placing one behind Émile Zola in his 1868 portrait—embracing their flat silhouettes and minimal modelling."
      },
      {
        "targetId": "mp-monet-sainte-adresse",
        "dir": "out",
        "label": "Flat bands & Japanese framing",
        "note": "In summer 1867 at Sainte-Adresse, Monet adapted Hokusai's high horizons and crisp horizontal bands of sea and sky—a debt confirmed by the Hokusai prints still at Giverny."
      },
      {
        "targetId": "mp-homer-breezing-up",
        "dir": "out",
        "label": "Japanese pavilion in Paris (1867)",
        "note": "Winslow Homer spent 1866–67 in Paris during the 1867 Exposition Universelle's Japanese pavilion, absorbing ukiyo-e diagonal motion and bold flat shapes into marine scenes like Breezing Up."
      },
      {
        "targetId": "mp-starry-night",
        "dir": "out",
        "label": "'These waves are claws' (1888)",
        "note": "In Letter 676 (September 1888) Van Gogh wrote vividly to Theo about Hokusai's Great Wave ('these waves are claws'); historians link its coiled spiral force to The Starry Night."
      },
      {
        "targetId": "mp-gauguin-day-of-the-god",
        "dir": "out",
        "label": "Japanese prints in Brittany & Tahiti",
        "note": "Gauguin collected ukiyo-e woodblock prints and carried reproductions to Tahiti, adapting their flattened space, crisp outlines, and unmodulated colour zones."
      },
      {
        "targetId": "mp-degas-dance-class",
        "dir": "out",
        "label": "Degas collected Hokusai's prints",
        "note": "Degas avidly collected Hokusai's Manga and ukiyo-e woodblocks, adapting their unexpected cropping, tilted perspectives, and candid unposed movement into his ballet scenes."
      }
    ],
    "sector": 5,
    "ring": 5
  },
  {
    "id": "mp-hiroshige-plum-garden",
    "localPath": "./assets/masterpieces/hiroshige-plum-garden.jpg",
    "imageAspect": 0.6786,
    "title": "Plum Garden at Kameido (Kameido Umeyashiki)",
    "artist": "Utagawa Hiroshige",
    "date": "1857",
    "medium": "Colour woodblock print",
    "widthCm": 24.4,
    "heightCm": 36,
    "collection": "Art Institute of Chicago",
    "frameStyle": "warm-oak",
    "isPrint": true,
    "isFlagship": false,
    "description": "From Hiroshige's series One Hundred Famous Views of Edo. An ancient plum tree's trunk slices boldly across the foreground, a dramatic framing device that astonished European painters.",
    "connections": [
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "Following Hokusai's landscape boom",
        "note": "Hiroshige's celebrated Edo landscape series followed the triumph of Hokusai's Thirty-Six Views of Mount Fuji, adopting both its landscape focus and imported Prussian blue."
      },
      {
        "targetId": "mp-the-bedroom",
        "dir": "out",
        "label": "Owned & copied by Van Gogh",
        "note": "Van Gogh owned this exact print, copied it in oil in 1887, and suppressed shadows in The Bedroom to match Japanese flat tints."
      },
      {
        "targetId": "mp-cassatt-childs-bath",
        "dir": "out",
        "label": "Flattened domestic space",
        "note": "Cassatt studied Edo woodblock prints at the 1890 Paris exhibition, adapting their patterned surfaces and steep viewpoint in The Child’s Bath."
      },
      {
        "targetId": "mp-whistlers-mother",
        "dir": "out",
        "label": "Hiroshige's poised asymmetry",
        "note": "Whistler collected Hiroshige's One Hundred Famous Views of Edo in Paris and London, translating their asymmetrical cropping and quiet tonal balance into his Arrangements."
      },
      {
        "targetId": "mp-paris-street",
        "dir": "out",
        "label": "Dramatic foreground cropping",
        "note": "Hiroshige's radical device of slicing a foreground trunk straight across the picture frame resonated in Caillebotte's plunging Parisian angles and silhouetted lamppost."
      },
      {
        "targetId": "mp-cafe-terrace",
        "dir": "out",
        "label": "Edo night streets → Arles",
        "note": "Van Gogh owned hundreds of ukiyo-e prints including Hiroshige's One Hundred Famous Views of Edo, whose receding night streets and starry blues informed Café Terrace at Night."
      },
      {
        "targetId": "mp-water-lilies",
        "dir": "out",
        "label": "Hung on Monet's Giverny walls",
        "note": "Monet hung dozens of Hiroshige prints in his dining room at Giverny, absorbing their cropped flora, wooden bridges, and flat vertical reflections."
      },
      {
        "targetId": "mp-degas-dance-class",
        "dir": "out",
        "label": "Asymmetric foreground cropping",
        "note": "Hiroshige's daring practice of slicing foreground objects right across the frame's edge echoed directly in Degas's off-center ballet rehearsals."
      }
    ],
    "sector": 5,
    "ring": 5
  },
  {
    "id": "mp-water-lilies",
    "localPath": "./assets/masterpieces/water-lilies.jpg",
    "imageAspect": 1.0408,
    "title": "Water Lilies",
    "artist": "Claude Monet",
    "date": "1906",
    "medium": "Oil on canvas",
    "widthCm": 94.1,
    "heightCm": 89.9,
    "collection": "Art Institute of Chicago",
    "frameStyle": "float-maple",
    "isFlagship": true,
    "description": "One of a group painted between 1903 and 1908 in Monet's water garden at Giverny. The nearly square canvas leaves out land and sky and shows only the water's surface, with reflections of trees and clouds.",
    "connections": [
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "Japanese print influence",
        "note": "Monet owned over two hundred ukiyo-e prints; historians link his horizon-free cropping to Japanese woodblock design."
      },
      {
        "targetId": "mp-korin-irises",
        "dir": "in",
        "label": "Japanese floral & bridge motif",
        "note": "Rinpa screen compositions of floating blossoms and wooden bridges resonated directly with Monet’s water garden at Giverny."
      },
      {
        "targetId": "mp-hiroshige-plum-garden",
        "dir": "in",
        "label": "Hiroshige prints at Giverny",
        "note": "Surrounded by Hiroshige's woodblock prints in his Giverny home, Monet translated their cropped foliage and reflected water surfaces into his late pond canvases."
      },
      {
        "targetId": "mp-the-kiss",
        "dir": "out",
        "label": "Square format & shimmering field",
        "note": "Monet's nearly square Giverny pond canvases and Vienna Secession appearances echoed in Klimt's square 1907–08 The Kiss, where depth dissolves into radiant surface."
      }
    ],
    "sector": 1,
    "ring": 7
  },
  {
    "id": "mp-paris-street",
    "localPath": "./assets/masterpieces/paris-street.jpg",
    "imageAspect": 1.2876,
    "title": "Paris Street; Rainy Day",
    "artist": "Gustave Caillebotte",
    "date": "1877",
    "medium": "Oil on canvas",
    "widthCm": 276.2,
    "heightCm": 212.2,
    "collection": "Art Institute of Chicago",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Caillebotte's largest work shows an intersection a short walk from his home, in a Paris whose medieval streets had recently been rebuilt as broad boulevards.",
    "sector": 1,
    "ring": 6,
    "connections": [
      {
        "targetId": "mp-hiroshige-plum-garden",
        "dir": "in",
        "label": "Japonisme & cropped perspective",
        "note": "Caillebotte's bold vertical lamppost bisecting the scene and cropped foreground figures echo the dramatic framing devices of Hiroshige's Edo prints."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "Manet's modern Paris & collector",
        "note": "Caillebotte collected Manet's paintings for his famed bequest and carried Manet's cool, unsentimental eye for modern Parisian life onto Haussmann's boulevards."
      },
      {
        "targetId": "mp-impression-sunrise",
        "dir": "in",
        "label": "Impressionist organizer & patron",
        "note": "Beyond exhibiting alongside Monet, Caillebotte funded the Impressionist shows and bought key works by Monet, Renoir, and Cézanne to save them for the French state."
      },
      {
        "targetId": "mp-monet-gare-saint-lazare",
        "dir": "in",
        "label": "Same district & 1877 exhibition",
        "note": "Caillebotte painted this intersection right beside Gare Saint-Lazare, showed it beside Monet's train-shed series in 1877, and purchased three of Monet's station canvases."
      },
      {
        "targetId": "mp-degas-dance-class",
        "dir": "in",
        "label": "Degas's tilted modern staging",
        "note": "Exhibiting alongside Degas in the Impressionist shows, Caillebotte echoed Degas's steep floor-plane geometry and cropped, candid street figures."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "out",
        "label": "Caillebotte's bequest & friendship",
        "note": "Caillebotte was Renoir's close friend, fellow Impressionist exhibitor, and patron—buying masterpieces like Bal du moulin de la Galette for his historic bequest to France."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "Early collector of Cézanne",
        "note": "When Parisian critics mocked Cézanne, Caillebotte bought his landscapes—including views of L'Estaque—securing them for the French nation in the Caillebotte Bequest."
      }
    ]
  },
  {
    "id": "mp-birth-of-venus",
    "localPath": "./assets/masterpieces/birth-of-venus.jpg",
    "imageAspect": 1.592,
    "title": "The Birth of Venus",
    "artist": "Sandro Botticelli",
    "date": "c. 1484–86",
    "medium": "Tempera on canvas",
    "widthCm": 278.9,
    "heightCm": 172.5,
    "collection": "Gallerie degli Uffizi, Florence",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "Venus arrives at the shore on a shell. Built on crisp Florentine linear drawing (disegno) in egg tempera, it is traditionally linked to the Medici villa at Castello, where Vasari later recorded seeing it.",
    "sector": 3,
    "ring": 3,
    "connections": [
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "in",
        "label": "Heir to Florentine Trecento",
        "note": "Botticelli worked within the Florentine tradition of clear contour and expressive gesture set in motion by Giotto a century and a half earlier."
      },
      {
        "targetId": "mp-masaccio-tribute-money",
        "dir": "in",
        "label": "Florentine perspective heritage",
        "note": "Working in Medici Florence, Botticelli inherited the clear spatial staging and human dignity inaugurated in the Brancacci Chapel by Masaccio."
      },
      {
        "targetId": "mp-mona-lisa",
        "dir": "out",
        "label": "Verrocchio's Florentine circle",
        "note": "Botticelli and Leonardo moved in Andrea del Verrocchio's Florentine circle; Leonardo even cited 'our Botticelli' by name in his Treatise on Painting."
      },
      {
        "targetId": "mp-school-of-athens",
        "dir": "out",
        "label": "Florentine disegno → High Renaissance",
        "note": "When Raphael moved to Florence in 1504, he absorbed the poised linear grace and classical mythological revival pioneered by Botticelli and the Medici circle."
      },
      {
        "targetId": "mp-modigliani-juan-gris",
        "dir": "out",
        "label": "Sinuous line in modern Paris",
        "note": "Trained in Florence before moving to Paris in 1906, Modigliani carried Botticelli's elongated, melodic contour line into his modernist portraits."
      }
    ]
  },
  {
    "id": "mp-titian-bacchus",
    "localPath": "./assets/masterpieces/titian-bacchus.jpg",
    "imageAspect": 1.1058,
    "title": "Bacchus and Ariadne",
    "artist": "Titian (Tiziano Vecellio)",
    "date": "1520–23",
    "medium": "Oil on canvas",
    "widthCm": 191,
    "heightCm": 176.5,
    "collection": "The National Gallery, London",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "Commissioned by Alfonso d'Este, Duke of Ferrara. A touchstone of Venetian colorito, built with costly lapis lazuli ultramarine, vermilion, and layered oil glazes rather than hard Florentine outlines.",
    "connections": [
      {
        "targetId": "mp-arnolfini-portrait",
        "dir": "in",
        "label": "Oil glazes behind Venetian colorito",
        "note": "Titian's radiant layered oil pigments grew out of the oil-glazing revolution brought from Flanders to Venice in the late fifteenth century."
      },
      {
        "targetId": "mp-michelangelo-creation-adam",
        "dir": "in",
        "label": "Michelangelo's heroic figure poses",
        "note": "In the 1520s and beyond, Titian fused Venetian radiant colour with the twisting, heroic anatomical energy popularized across Italy by Michelangelo."
      },
      {
        "targetId": "mp-el-greco-assumption",
        "dir": "out",
        "label": "Venetian studio lineage",
        "note": "El Greco worked in Venice in the 1560s, absorbing Titian's luminous oil colour before carrying it to Spain."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "out",
        "label": "Studied by Delacroix",
        "note": "Delacroix studied Venetian oil colour closely and praised Titian's painterly brushwork over neoclassical contour."
      },
      {
        "targetId": "mp-las-meninas",
        "dir": "out",
        "label": "Curated by Velázquez in Madrid",
        "note": "Velázquez studied Titian in Venice (1629, 1649–51) and oversaw King Philip IV's vast holdings of Titians in Madrid, absorbing Venetian loose brushwork and luminous colour."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "out",
        "label": "Studied by Rembrandt in Amsterdam",
        "note": "Rembrandt studied Titian's paintings in Alphonso López's Amsterdam collection around 1639–41, adapting Titian's leaning pose and rich painterly brushwork."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "out",
        "label": "Copied by Manet",
        "note": "Manet studied Titian in Italy and the Louvre—famously recasting Titian's Venus of Urbino as Olympia (1863) and absorbing Venetian bold colour contrasts."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "Cézanne's Louvre colour studies",
        "note": "Cézanne copied Titian and Venetian colourists at the Louvre, looking to their chromatic richness as he built landscape space purely through colour modulation."
      },
      {
        "targetId": "mp-caravaggio-calling-matthew",
        "dir": "out",
        "label": "Northern Italian painterly realism",
        "note": "Caravaggio's direct, unidealized brushwork and luminous pigment against deep shadows grew out of the Venetian-Lombard colorito tradition shaped by Titian."
      },
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "out",
        "label": "Rubens copied Titian obsessively",
        "note": "In Italy and Madrid, Rubens painted full-size copies of Titian's mythologies—including Titian's Bacchanals—absorbing Venetian glowing colour and lush brushwork."
      }
    ],
    "sector": 3,
    "ring": 3
  },
  {
    "id": "mp-durer-self-portrait",
    "localPath": "./assets/masterpieces/durer-self-portrait.jpg",
    "imageAspect": 0.7229,
    "title": "Self-Portrait at Twenty-Eight",
    "artist": "Albrecht Dürer",
    "date": "1500",
    "medium": "Oil on lime panel",
    "widthCm": 48.9,
    "heightCm": 67.1,
    "collection": "Alte Pinakothek, Munich",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Dürer depicts himself in a strictly symmetrical frontal pose previously reserved for images of Christ, combining Northern oil precision with Italian Renaissance ideas of the artist as thinker.",
    "connections": [
      {
        "targetId": "mp-school-of-athens",
        "dir": "in",
        "label": "Italian perspective goes north",
        "note": "Dürer traveled twice to Italy and published treatises bringing Italian linear perspective and proportion north of the Alps."
      },
      {
        "targetId": "mp-arnolfini-portrait",
        "dir": "in",
        "label": "Netherlandish oil-on-panel craft",
        "note": "Dürer built on the luminous oil-glazing realism pioneered by Jan van Eyck, whose Ghent Altarpiece he later traveled to Flanders to admire in 1521."
      },
      {
        "targetId": "mp-mona-lisa",
        "dir": "in",
        "label": "Copied Leonardo's knot designs",
        "note": "Dürer shared Leonardo's quest for ideal human proportion and carved his Six Knots woodcuts directly after Italian engravings from Leonardo's circle."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "out",
        "label": "Collected by Rembrandt",
        "note": "Rembrandt avidly bought Dürer woodcuts and engravings at Amsterdam auctions—acquiring nine sets of The Life of the Virgin in 1638 alone—for his studio collection."
      },
      {
        "targetId": "mp-american-gothic",
        "dir": "out",
        "label": "Studied by Grant Wood (1928)",
        "note": "In 1928 Grant Wood visited Munich's Alte Pinakothek—where this self-portrait hangs—and adopted Dürer's sharp Northern Renaissance detail for American Gothic."
      },
      {
        "targetId": "mp-algorithmic-plotter-1968",
        "dir": "out",
        "label": "Geometric systems → Vera Molnár",
        "note": "Computer-art pioneer Vera Molnár paid direct tribute to Dürer's mathematical treatises and Melencolia I magic square in her algorithmic Hommage à Dürer series."
      }
    ],
    "sector": 2,
    "ring": 3
  },
  {
    "id": "mp-night-watch",
    "localPath": "./assets/masterpieces/night-watch.jpg",
    "imageAspect": 1.194,
    "title": "The Night Watch",
    "artist": "Rembrandt van Rijn",
    "date": "1642",
    "medium": "Oil on canvas",
    "widthCm": 437,
    "heightCm": 363,
    "collection": "Rijksmuseum, Amsterdam",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "A group portrait of the Amsterdam militia company of Captain Frans Banninck Cocq. In 1715 the canvas was cut down on all four sides to fit a wall in the town hall, losing two figures at the left.",
    "connections": [
      {
        "targetId": "mp-mughal-forktail",
        "dir": "in",
        "label": "Rembrandt's Mughal drawings",
        "note": "Rembrandt collected Mughal miniatures in Amsterdam and made around twenty-five pen-and-wash copies of them in the 1650s."
      },
      {
        "targetId": "mp-mona-lisa",
        "dir": "in",
        "label": "Drew after Leonardo's Last Supper",
        "note": "Rembrandt closely studied Leonardo's compositions—making red-chalk drawings after the Last Supper in 1634–35—and pushed chiaroscuro to theatrical intensity."
      },
      {
        "targetId": "mp-school-of-athens",
        "dir": "in",
        "label": "Rembrandt sketched Raphael (1639)",
        "note": "Rembrandt studied Raphael's portrait of Baldassare Castiglione at an Amsterdam auction in 1639, measuring his own Dutch ambitions against High Renaissance masters."
      },
      {
        "targetId": "mp-durer-self-portrait",
        "dir": "in",
        "label": "Collected & studied Dürer prints",
        "note": "Rembrandt kept extensive portfolios of Albrecht Dürer's prints in his Amsterdam studio, buying entire sets at auction in 1637–38 as a printmaker and dealer."
      },
      {
        "targetId": "mp-titian-bacchus",
        "dir": "in",
        "label": "Venetian brushwork in Amsterdam",
        "note": "Rembrandt examined Titian canvases circulating in Amsterdam in 1639–41, rivaling Venetian rich pigment and tactile glazing in his mature works."
      },
      {
        "targetId": "mp-caravaggio-calling-matthew",
        "dir": "in",
        "label": "Tenebrism via Utrecht Caravaggisti",
        "note": "Through Dutch followers of Caravaggio in Utrecht, Rembrandt inherited dramatic raking light and turned it into the luminous theatrical focus of The Night Watch."
      },
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "in",
        "label": "Rivaling Rubens's Baroque drama",
        "note": "Rembrandt collected Rubens prints and competed directly with Rubens's sweeping Baroque staging when composing ambitious dramatic works like The Night Watch."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "out",
        "label": "Chiaroscuro → Romantic drama",
        "note": "Delacroix deeply admired Rembrandt's dramatic light and dark contrasts as a counterweight to cool academic drawing."
      },
      {
        "targetId": "mp-great-wave",
        "dir": "out",
        "label": "Dutch trade at Dejima",
        "note": "Dutch VOC traders at Nagasaki’s Dejima island brought European perspective prints and synthetic Prussian blue pigment to Edo Japan."
      },
      {
        "targetId": "mp-pearl-earring",
        "dir": "out",
        "label": "Delft link via Carel Fabritius",
        "note": "Rembrandt's most gifted pupil, Carel Fabritius, moved to Delft around 1650, bridging Amsterdam chiaroscuro with the luminous Delft school of Johannes Vermeer."
      },
      {
        "targetId": "mp-vangogh-self-portrait",
        "dir": "out",
        "label": "Van Gogh's Dutch idol",
        "note": "Van Gogh stood transfixed before The Night Watch at the Rijksmuseum in October 1885 and consciously followed Rembrandt's lifelong practice of searching self-portraiture."
      },
      {
        "targetId": "mp-starry-night",
        "dir": "out",
        "label": "Painting from imagination",
        "note": "In a July 1888 letter from Arles, Van Gogh praised Rembrandt alongside Delacroix for painting 'from the imagination' with glowing darks and luminous colour."
      },
      {
        "targetId": "mp-goya-third-of-may",
        "dir": "out",
        "label": "Goya's master of dark light",
        "note": "Goya explicitly named Rembrandt alongside Velázquez as his supreme master, channeling Rembrandt's brooding nocturnal drama and etching mastery into Spanish art."
      },
      {
        "targetId": "mp-courbet-painters-studio",
        "dir": "out",
        "label": "Courbet's 1846–47 Amsterdam trip",
        "note": "Courbet traveled to the Netherlands in 1846–47 to study The Night Watch, praising Rembrandt's rich, physical brushwork and glowing dark atmosphere."
      }
    ],
    "sector": 2,
    "ring": 4
  },
  {
    "id": "mp-wanderer-fog",
    "localPath": "./assets/masterpieces/wanderer-fog.jpg",
    "imageAspect": 0.781,
    "title": "Wanderer above the Sea of Fog",
    "artist": "Caspar David Friedrich",
    "date": "c. 1818",
    "medium": "Oil on canvas",
    "widthCm": 74.8,
    "heightCm": 94.8,
    "collection": "Hamburger Kunsthalle, Hamburg",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "A figure seen from behind, a Rückenfigur, looks out over fog-covered peaks based on sketches Friedrich made in the Elbe Sandstone Mountains.",
    "sector": 2,
    "ring": 5,
    "connections": [
      {
        "targetId": "mp-apollo-earthrise-1968",
        "dir": "out",
        "label": "Romantic Sublime → orbital view",
        "note": "Friedrich's quiet awe before vast horizons found a 20th-century echo in Apollo 8's view of Earth rising over the Moon."
      },
      {
        "targetId": "mp-jwst-cosmic-cliffs-2022",
        "dir": "out",
        "label": "Romantic abyss → deep space",
        "note": "Friedrich's quiet awe before an infinite sea of mist finds a 21st-century echo in JWST's Cosmic Cliffs peering into glowing interstellar star-forming ridges."
      }
    ]
  },
  {
    "id": "mp-las-meninas",
    "localPath": "./assets/masterpieces/las-meninas.jpg",
    "imageAspect": 0.869,
    "title": "Las Meninas",
    "artist": "Diego Velázquez",
    "date": "1656",
    "medium": "Oil on canvas",
    "widthCm": 276,
    "heightCm": 318,
    "collection": "Museo Nacional del Prado, Madrid",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Painted in the royal Alcázar in Madrid. Velázquez shows himself at his easel among the household of the Infanta Margaret Theresa; a mirror on the back wall reflects King Philip IV and Queen Mariana.",
    "connections": [
      {
        "targetId": "mp-arnolfini-portrait",
        "dir": "in",
        "label": "Van Eyck's mirror in Madrid",
        "note": "Van Eyck's Arnolfini Portrait hung in Madrid's Alcázar, where Velázquez served as curator of the royal pictures."
      },
      {
        "targetId": "mp-titian-bacchus",
        "dir": "in",
        "label": "Venetian colour at Philip IV's court",
        "note": "As Philip IV's court painter and curator of the royal Titians—and through two journeys to Venice—Velázquez built his fluid late brushwork on Titian's example."
      },
      {
        "targetId": "mp-el-greco-assumption",
        "dir": "in",
        "label": "Predecessor in Spanish portraiture",
        "note": "Trained under Francisco Pacheco—who visited El Greco in Toledo in 1611—Velázquez inherited and transformed Spain's tradition of psychologically penetrating portraits."
      },
      {
        "targetId": "mp-caravaggio-calling-matthew",
        "dir": "in",
        "label": "Caravaggist light in early Seville",
        "note": "Velázquez began his career in Seville immersed in Caravaggio's tenebrist naturalism, later opening those dramatic shadows into the airy interior light of Las Meninas."
      },
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "in",
        "label": "Worked beside Rubens in Madrid",
        "note": "Sharing a royal studio with Rubens in 1628–29 proved pivotal for Velázquez, who took Rubens's advice to travel to Italy and loosened his brushwork afterward."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "out",
        "label": "Studied by Manet in 1865",
        "note": "Manet visited Madrid in 1865, called Velázquez 'the painter of painters,' and adapted his flat grey ground and stark blacks."
      },
      {
        "targetId": "mp-sargent-swinton",
        "dir": "out",
        "label": "Copied by Sargent",
        "note": "Sargent copied Velázquez's canvases at the Prado and built his fluid portrait brushwork from that study."
      },
      {
        "targetId": "mp-whistlers-mother",
        "dir": "out",
        "label": "Whistler's tonal model",
        "note": "Whistler admired Velázquez's restrained harmonies of grey, black, and muted flesh tones, echoing them in his Arrangements."
      },
      {
        "targetId": "mp-cassatt-childs-bath",
        "dir": "out",
        "label": "Studied by Cassatt in Madrid (1872)",
        "note": "Mary Cassatt spent six months in Spain starting in October 1872, visiting the Prado daily to copy Velázquez and absorbing his rapid, spontaneous brushwork."
      },
      {
        "targetId": "mp-goya-third-of-may",
        "dir": "out",
        "label": "Goya's 1778 Velázquez etchings",
        "note": "Naming Velázquez one of his three sole masters, Goya made an entire series of etchings after Velázquez's royal paintings—including Las Meninas—in 1778."
      },
      {
        "targetId": "mp-courbet-painters-studio",
        "dir": "out",
        "label": "Recast as a Realist manifesto",
        "note": "Courbet's monumental Painter's Studio consciously echoes Las Meninas's bold staging of the artist at his easel surrounded by figures from every level of society."
      }
    ],
    "sector": 3,
    "ring": 4
  },
  {
    "id": "mp-school-of-athens",
    "localPath": "./assets/masterpieces/school-of-athens.jpg",
    "imageAspect": 1.4207,
    "title": "The School of Athens",
    "artist": "Raphael",
    "date": "1509–11",
    "medium": "Fresco (photograph of the wall, shown reduced)",
    "widthCm": 770,
    "heightCm": 500,
    "collection": "Stanza della Segnatura, Vatican Museums",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "description": "Raphael's fresco in the Vatican. Its perspective lines meet between the central figures of Plato and Aristotle, and the vaulted hall echoes Bramante's designs for the new St. Peter's. The wall painting itself is about 5 by 7.7 metres.",
    "connections": [
      {
        "targetId": "mp-mona-lisa",
        "dir": "in",
        "label": "Studied Leonardo in Florence",
        "note": "Raphael studied Leonardo's compositions in Florence from c. 1504 and is widely thought to have given Plato Leonardo's likeness."
      },
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "in",
        "label": "Giotto's spatial breakthrough",
        "note": "Giotto's solid figures and architectural staging in Padua set in motion the Renaissance tradition Raphael perfected in Rome."
      },
      {
        "targetId": "mp-boscoreale-fresco",
        "dir": "in",
        "label": "Classical Roman illusionism",
        "note": "Rediscovered Roman wall paintings and vaulted imperial architecture informed Raphael's monumental classical staging in the Vatican."
      },
      {
        "targetId": "mp-birth-of-venus",
        "dir": "in",
        "label": "Florentine linear grace",
        "note": "Raphael's balanced figures and humanist revival of classical antiquity grew directly out of the Florentine Quattrocento culture shaped by Botticelli."
      },
      {
        "targetId": "mp-masaccio-tribute-money",
        "dir": "in",
        "label": "Brancacci Chapel classroom",
        "note": "Like Leonardo and Michelangelo, Raphael studied Masaccio's Brancacci Chapel in Florence, building The School of Athens's architectural perspective on Masaccio's breakthrough."
      },
      {
        "targetId": "mp-michelangelo-creation-adam",
        "dir": "in",
        "label": "Sistine Chapel shockwave (1511)",
        "note": "Seeing Michelangelo's Sistine frescoes down the Vatican corridor in 1511 inspired Raphael to infuse The School of Athens with bolder muscular scale and to insert Heraclitus as a tribute to Michelangelo."
      },
      {
        "targetId": "mp-durer-self-portrait",
        "dir": "out",
        "label": "Perspective crosses the Alps",
        "note": "Albrecht Dürer absorbed Italian Renaissance perspective and proportion theory and spread it across Northern Europe."
      },
      {
        "targetId": "mp-el-greco-assumption",
        "dir": "out",
        "label": "Studied in Rome (1570)",
        "note": "After leaving Venice, El Greco settled in Rome in 1570, studying the monumental frescoes of Michelangelo and Raphael before moving on to Toledo."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "out",
        "label": "Sketched by Rembrandt (1639)",
        "note": "At an Amsterdam auction in April 1639, Rembrandt sketched Raphael's Baldassare Castiglione and borrowed its noble composure for his own self-portraits."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "out",
        "label": "Renoir's 1881 Italian epiphany",
        "note": "Traveling to Italy in autumn 1881—the year of Two Sisters—Renoir studied Raphael's frescoes in Rome and resolved to restore firmer classical drawing to his art."
      },
      {
        "targetId": "mp-ingres-grande-odalisque",
        "dir": "out",
        "label": "Ingres's supreme idol in Rome",
        "note": "Ingres spent eighteen years in Italy worshiping Raphael above all painters, modeling his poised classical harmony and razor-pure line on Raphael's Vatican frescoes."
      }
    ],
    "sector": 3,
    "ring": 3
  },
  {
    "id": "mp-liberty-leading",
    "localPath": "./assets/masterpieces/liberty-leading.jpg",
    "imageAspect": 1.2463,
    "title": "Liberty Leading the People",
    "artist": "Eugène Delacroix",
    "date": "1830",
    "medium": "Oil on canvas",
    "widthCm": 325,
    "heightCm": 260,
    "collection": "Musée du Louvre, Paris",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "Delacroix's response to the July Revolution of 1830, which overthrew King Charles X. An allegorical figure of Liberty carries the tricolour over a barricade.",
    "connections": [
      {
        "targetId": "mp-titian-bacchus",
        "dir": "in",
        "label": "Heir to Venetian colour",
        "note": "Delacroix championed Rubens and Venetian colourists like Titian against strict neoclassical drawing."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "in",
        "label": "Rembrandt's dramatic light",
        "note": "Delacroix studied Rembrandt's chiaroscuro to infuse Romantic drama with deep shadow and glowing highlights."
      },
      {
        "targetId": "mp-michelangelo-creation-adam",
        "dir": "in",
        "label": "Michelangelo's tragic grandeur",
        "note": "Delacroix deeply revered Michelangelo—publishing an essay on him in 1830—and echoed his heroic, turbulent figure groupings in Liberty Leading the People."
      },
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "in",
        "label": "Delacroix's Baroque colour idol",
        "note": "Calling Rubens 'the Homer of painting,' Delacroix studied his surging diagonal compositions and rich flesh tones at the Louvre before painting Liberty Leading the People."
      },
      {
        "targetId": "mp-goya-third-of-may",
        "dir": "in",
        "label": "Copied Goya's Caprichos (1824)",
        "note": "Six years before painting Liberty Leading the People, Delacroix studied and copied Goya's prints, channeling Goya's raw emotional witness of contemporary history."
      },
      {
        "targetId": "mp-constable-hay-wain",
        "dir": "in",
        "label": "Electrified by The Hay Wain (1824)",
        "note": "Seeing Constable's The Hay Wain at the 1824 Paris Salon revolutionized Delacroix's palette, teaching him to spark landscapes and skies with flecks of pure divided colour."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "out",
        "label": "Homage to Delacroix (1864)",
        "note": "Young Manet visited Delacroix to copy The Barque of Dante, attended his 1863 funeral, and stood beside Whistler in Fantin-Latour's group portrait Homage to Delacroix."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "out",
        "label": "Copied by Renoir (1875)",
        "note": "Renoir deeply revered Delacroix's glowing palette—copying Delacroix's Jewish Wedding in Morocco in 1875—and carried that sensuous warmth into his Impressionist canvases."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "Cézanne's lifelong colourist hero",
        "note": "Cézanne copied Delacroix at the Louvre and planned an Apotheosis of Delacroix, crediting him with liberating colour as a structural force in French painting."
      },
      {
        "targetId": "mp-grande-jatte",
        "dir": "out",
        "label": "Saint-Sulpice colour notes (1881)",
        "note": "In 1881 Seurat studied Delacroix's murals in the church of Saint-Sulpice, taking detailed notes on his hatched complementary contrasts (flochetage) before inventing Pointillism."
      },
      {
        "targetId": "mp-signac-les-andelys",
        "dir": "out",
        "label": "Signac's 1899 manifesto",
        "note": "Paul Signac explicitly traced Neo-Impressionism's lineage back to Delacroix in his foundational 1899 treatise, From Eugène Delacroix to Neo-Impressionism."
      },
      {
        "targetId": "mp-starry-night",
        "dir": "out",
        "label": "Van Gogh's colourist bible",
        "note": "Van Gogh revered Delacroix as the supreme master of expressive colour, copying his compositions at Saint-Rémy and invoking Delacroix's Prussian blue and yellow-orange chords."
      }
    ],
    "sector": 1,
    "ring": 5
  },
  {
    "id": "mp-impression-sunrise",
    "localPath": "./assets/masterpieces/impression-sunrise.jpg",
    "imageAspect": 1.2851,
    "title": "Impression, Sunrise",
    "artist": "Claude Monet",
    "date": "1872",
    "medium": "Oil on canvas",
    "widthCm": 63,
    "heightCm": 48,
    "collection": "Musée Marmottan Monet, Paris",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "description": "The harbour at Le Havre, painted from a hotel window. When it was shown in Paris in 1874, the critic Louis Leroy seized on its title to mock the exhibitors as Impressionists, and the name stuck.",
    "connections": [
      {
        "targetId": "mp-fighting-temeraire",
        "dir": "in",
        "label": "Turner in London (1870–71)",
        "note": "Monet studied Turner's luminous mists and sunsets in London during 1870–71, shortly before painting Le Havre."
      },
      {
        "targetId": "mp-constable-hay-wain",
        "dir": "in",
        "label": "Constable's fleeting skies in London",
        "note": "Spending 1870–71 in London, Monet absorbed Constable's devotion to capturing passing clouds and shimmering daylight directly on the canvas."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "in",
        "label": "Impressionist co-founder & London ally",
        "note": "Pissarro stood beside Monet in London (1870–71) and helped draft the charter for the 1874 exhibition where Impression, Sunrise gave the movement its name."
      },
      {
        "targetId": "mp-grande-jatte",
        "dir": "out",
        "label": "Systematised by Seurat",
        "note": "Seurat found Impressionist colour too instinctive and sought to turn broken light into a scientific system."
      },
      {
        "targetId": "mp-paris-street",
        "dir": "out",
        "label": "Patron of the Impressionists",
        "note": "Gustave Caillebotte joined the Impressionist exhibitions in 1876, financed the group's shows, and built the landmark Caillebotte Bequest preserving Monet's canvases for France."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "1874 First Impressionist show",
        "note": "Cézanne exhibited alongside Monet's Impression, Sunrise at Nadar's studio in 1874, absorbing Impressionism's bright palette before turning it into solid geometric structure."
      },
      {
        "targetId": "mp-signac-les-andelys",
        "dir": "out",
        "label": "Monet's 1880 show decided Signac's path",
        "note": "Seeing Claude Monet's 1880 exhibition at age sixteen decided Paul Signac's career as a painter; Signac wrote to Monet for advice before codifying Neo-Impressionism with Seurat."
      },
      {
        "targetId": "mp-cassatt-childs-bath",
        "dir": "out",
        "label": "Impressionist exhibitions (1879–86)",
        "note": "Mary Cassatt exhibited alongside Monet in four Impressionist exhibitions starting in 1879 and passionately promoted Monet's paintings to American collectors."
      },
      {
        "targetId": "mp-sargent-swinton",
        "dir": "out",
        "label": "Sargent painted with Monet (1885)",
        "note": "In 1885 John Singer Sargent visited Monet at Giverny—painting Claude Monet Painting by the Edge of a Wood—and carried Monet's fluid outdoor light into his society portraits."
      }
    ],
    "sector": 1,
    "ring": 6
  },
  {
    "id": "mp-manet-fifer",
    "localPath": "./assets/masterpieces/manet-fifer.jpg",
    "imageAspect": 0.5857,
    "title": "The Fifer (Le Fifre)",
    "artist": "Édouard Manet",
    "date": "1866",
    "medium": "Oil on canvas",
    "widthCm": 97,
    "heightCm": 160.5,
    "collection": "Musée d'Orsay, Paris",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Rejected by the 1866 Paris Salon. Painted after Manet's 1865 trip to Spain, the young bandsman stands against an almost blank grey ground with minimal modelling—a bold break toward flat modern painting.",
    "connections": [
      {
        "targetId": "mp-las-meninas",
        "dir": "in",
        "label": "Velázquez in Madrid (1865)",
        "note": "Manet called Velázquez 'the painter of painters' after seeing his work at the Prado, adapting his neutral background and bold blacks."
      },
      {
        "targetId": "mp-titian-bacchus",
        "dir": "in",
        "label": "Titian in Italy & the Louvre",
        "note": "Manet copied Titian in Florence and Paris, drawing on Venetian painterly directness and glowing colour planes as he broke with academic finish."
      },
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "Flat contours of Japanese prints",
        "note": "Like other 1860s Paris modernists, Manet studied ukiyo-e woodblock prints, echoing their bold flat shapes and unmodeled dark contours in Le Fifre."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "in",
        "label": "Admired Delacroix's painterly freedom",
        "note": "Manet copied Delacroix early in his career and honored him in Fantin-Latour's Homage to Delacroix, inheriting his championing of bold brushwork over academic polish."
      },
      {
        "targetId": "mp-caravaggio-calling-matthew",
        "dir": "in",
        "label": "Direct lighting without soft half-tones",
        "note": "Like Velázquez and Goya, Caravaggio's crisp, direct illumination and unvarnished modern figures helped inspire Manet's rejection of soft academic shading."
      },
      {
        "targetId": "mp-goya-third-of-may",
        "dir": "in",
        "label": "Studied Goya in Madrid (1865)",
        "note": "Visiting Madrid in 1865, Manet absorbed Goya's stark blacks, rapid brushwork, and modern unsentimental directness—echoed in Le Fifre just months later."
      },
      {
        "targetId": "mp-courbet-painters-studio",
        "dir": "in",
        "label": "Blueprint for independent modernism",
        "note": "Courbet's unapologetic everyday subjects and self-funded 1855 Pavilion of Realism opened the door for Manet's break with the official Paris Salon."
      },
      {
        "targetId": "mp-whistlers-mother",
        "dir": "out",
        "label": "1863 Salon des Refusés allies",
        "note": "Manet's Déjeuner sur l'herbe and Whistler's Symphony in White, No. 1 were the twin sensations of the 1863 Salon des Refusés; both shared a devotion to Velázquez and flat tonal design."
      },
      {
        "targetId": "mp-monet-sainte-adresse",
        "dir": "out",
        "label": "Café Guerbois mentor",
        "note": "In the mid-1860s young Monet admired Manet's bold, unvarnished modern subjects and bright daylight, later painting side by side with Manet at Argenteuil in 1874."
      },
      {
        "targetId": "mp-monet-bennecourt",
        "dir": "out",
        "label": "Flattened planes → plein-air river",
        "note": "Manet's crisp sunlit tonal contrasts helped launch Monet's late-1860s riverbanks, before Monet in turn persuaded Manet to paint outdoors at Argenteuil in 1874."
      },
      {
        "targetId": "mp-monet-gare-saint-lazare",
        "dir": "out",
        "label": "Modern rail & Paris life",
        "note": "Manet lived beside Gare Saint-Lazare and painted The Railway there in 1873—pioneering the modern urban-rail subject Monet transformed into a 12-canvas steam series in 1877."
      },
      {
        "targetId": "mp-homer-breezing-up",
        "dir": "out",
        "label": "Homer's 1867 Paris visit",
        "note": "During ten months in Paris (1866–67), Winslow Homer encountered Manet's independent pavilion at the 1867 Exposition Universelle, sharpening his bright outdoor light and broad brushwork."
      },
      {
        "targetId": "mp-paris-street",
        "dir": "out",
        "label": "Chronicling Haussmann's Paris",
        "note": "Manet's unsentimental scenes of modern Parisian boulevards and cafés—and Caillebotte's purchases of Manet's paintings—set the stage for Caillebotte's monumental cityscapes."
      },
      {
        "targetId": "mp-cassatt-childs-bath",
        "dir": "out",
        "label": "Cassatt's Parisian master",
        "note": "Mary Cassatt regarded Manet alongside Courbet as one of her modern masters, and later guided American patrons like the Havemeyers to acquire Manet's works."
      },
      {
        "targetId": "mp-sargent-swinton",
        "dir": "out",
        "label": "Parisian alla prima brushwork",
        "note": "Training in Paris in the 1870s, Sargent absorbed Manet's direct, economical brushwork and Velázquez-inspired play of darks and luminous whites."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "A Modern Olympia (1873–74)",
        "note": "Cézanne admired Manet's radical defiance of the Salon, even painting A Modern Olympia (1873–74) as a direct, provocative homage to Manet's famous nude."
      },
      {
        "targetId": "mp-degas-dance-class",
        "dir": "out",
        "label": "Café Guerbois friends & rivals",
        "note": "Meeting at the Louvre around 1862, Manet and Degas became lifelong friends and spirited rivals, uniting an Old Master discipline with unsentimental modern Parisian life."
      }
    ],
    "sector": 1,
    "ring": 6
  },
  {
    "id": "mp-signac-les-andelys",
    "localPath": "./assets/masterpieces/signac-les-andelys.jpg",
    "imageAspect": 1.5317,
    "title": "Les Andelys, Côte d'Aval",
    "artist": "Paul Signac",
    "date": "1886",
    "medium": "Oil on canvas",
    "widthCm": 92,
    "heightCm": 60,
    "collection": "Art Institute of Chicago",
    "frameStyle": "float-maple",
    "isFlagship": false,
    "description": "Painted along the Seine in the very year Seurat unveiled La Grande Jatte. Signac built the river, chalk bank, and hillside from mosaic-like touches of pure colour laid side by side.",
    "connections": [
      {
        "targetId": "mp-grande-jatte",
        "dir": "in",
        "label": "Neo-Impressionist partnership",
        "note": "Signac worked alongside Seurat from 1884 and published the movement's manifesto, From Eugène Delacroix to Neo-Impressionism."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "in",
        "label": "From Delacroix to Neo-Impressionism",
        "note": "In his 1899 manifesto, Signac cast Delacroix as the spiritual founder of Neo-Impressionism for breaking pigment into luminous optical touches."
      },
      {
        "targetId": "mp-impression-sunrise",
        "dir": "in",
        "label": "Converted by Monet's 1880 show",
        "note": "Paul Signac later credited an 1880 exhibition of Monet's paintings with deciding his career, launching him from pure-spectrum Impressionism into Divisionism."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "in",
        "label": "Neo-Impressionist comrade (1885–90)",
        "note": "Pissarro welcomed Signac's scientific colour theories in 1885, painting Divisionist canvases alongside him and securing Neo-Impressionism's debut at the 1886 exhibition."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "Pointillism → Fauvism",
        "note": "Matisse spent the summer of 1904 painting with Signac in Saint-Tropez before liberating those pure touches into Fauvism in 1905."
      },
      {
        "targetId": "mp-vangogh-self-portrait",
        "dir": "out",
        "label": "Painted together at Asnières (1887)",
        "note": "Van Gogh painted side by side with Paul Signac along the Seine at Asnières in spring 1887, adopting divisionist colour dashes—and later hosting Signac in Arles in 1889."
      },
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "out",
        "label": "Divisionism → Dutch primary colour",
        "note": "Signac's pure-spectrum Neo-Impressionist theory shaped Dutch Luminism and Mondrian's 1908–10 coastal studies in Domburg before his move to Paris."
      }
    ],
    "sector": 1,
    "ring": 6
  },
  {
    "id": "mp-cafe-terrace",
    "localPath": "./assets/masterpieces/cafe-terrace.jpg",
    "imageAspect": 0.7975,
    "title": "Café Terrace at Night",
    "artist": "Vincent van Gogh",
    "date": "1888",
    "medium": "Oil on canvas",
    "widthCm": 65.3,
    "heightCm": 80.7,
    "collection": "Kröller-Müller Museum, Otterlo",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "description": "Painted on the spot, at night, on the Place du Forum in Arles. Van Gogh described it to his sister as a night picture without black in it, done with blue, violet, green and lemon-yellow.",
    "sector": 2,
    "ring": 7,
    "connections": [
      {
        "targetId": "mp-pearl-earring",
        "dir": "in",
        "label": "Admired Vermeer's palette (July 1888)",
        "note": "In July 1888 Van Gogh wrote enthusiastically about Vermeer's blue-and-lemon-yellow harmony—just weeks before building this night scene from blue, violet, and lemon-yellow."
      },
      {
        "targetId": "mp-hiroshige-plum-garden",
        "dir": "in",
        "label": "Hiroshige's nocturnal perspective",
        "note": "Van Gogh studied Hiroshige's Edo night views closely, adapting their steep street recession and luminous blue darkness in his Arles café nocturne."
      },
      {
        "targetId": "mp-grande-jatte",
        "dir": "in",
        "label": "Seurat's complementary colour laws",
        "note": "Having absorbed Seurat's optical theories in Paris, Van Gogh painted this Arles night scene without black, intensifying cobalt blue directly against orange-yellow light."
      }
    ]
  },
  {
    "id": "mp-the-bedroom",
    "localPath": "./assets/masterpieces/the-bedroom.jpg",
    "imageAspect": 1.2766,
    "title": "The Bedroom",
    "artist": "Vincent van Gogh",
    "date": "1889",
    "medium": "Oil on canvas",
    "widthCm": 92.3,
    "heightCm": 73.6,
    "collection": "Art Institute of Chicago",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "description": "One of three versions of Van Gogh's bedroom in the Yellow House at Arles. He wrote that the shadows are suppressed and the colour laid in flat tints like Japanese prints, and that the picture should express utter repose.",
    "connections": [
      {
        "targetId": "mp-hiroshige-plum-garden",
        "dir": "in",
        "label": "Flat tints like Japanese prints",
        "note": "Van Gogh collected over six hundred Japanese prints—including Hiroshige's Plum Garden—and suppressed shadows here to echo them."
      },
      {
        "targetId": "mp-gauguin-day-of-the-god",
        "dir": "out",
        "label": "Yellow House in Arles (1888)",
        "note": "Van Gogh painted The Bedroom to welcome Paul Gauguin to their 'Studio of the South' in Arles, where the two lived and painted side by side for nine intense weeks."
      }
    ],
    "sector": 2,
    "ring": 7
  },
  {
    "id": "mp-gauguin-day-of-the-god",
    "localPath": "./assets/masterpieces/gauguin-day-of-the-god.jpg",
    "imageAspect": 1.341,
    "title": "Mahana no atua (Day of the God)",
    "artist": "Paul Gauguin",
    "date": "1894",
    "medium": "Oil on canvas",
    "widthCm": 91,
    "heightCm": 68,
    "collection": "Art Institute of Chicago",
    "frameStyle": "warm-oak",
    "isFlagship": false,
    "description": "Painted in Paris between Gauguin's two stays in Tahiti. Pink sand and swirling bands of yellow, red, and blue flatten the foreground into decorative, non-naturalistic colour zones.",
    "connections": [
      {
        "targetId": "mp-nebamun-marshes",
        "dir": "in",
        "label": "Nebamun's Egyptian frieze",
        "note": "Gauguin adapted the flat profile figures and frieze rhythm of Nebamun's tomb paintings in the British Museum when composing his Tahitian canvases."
      },
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "Flattened ukiyo-e colour planes",
        "note": "Gauguin studied Japanese woodblock prints closely, drawing on their bold contours and flat decorative colour bands in works like Day of the God."
      },
      {
        "targetId": "mp-the-bedroom",
        "dir": "in",
        "label": "Shared studio in Arles (1888)",
        "note": "In autumn 1888 Gauguin lived and painted alongside Van Gogh in the Yellow House at Arles, exchanging bold, simplified colour planes before returning to Tahiti."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "Owned & studied Cézanne",
        "note": "Gauguin treasured a Cézanne still life in his own collection—parting with it only in dire need—and echoed Cézanne's compressed depth and constructive colour zones."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "in",
        "label": "Pissarro was Gauguin's first master",
        "note": "Before leaving Paris for Brittany and Tahiti, Gauguin learned to paint under Camille Pissarro's patient guidance at Pontoise, calling him 'one of my masters.'"
      },
      {
        "targetId": "mp-degas-dance-class",
        "dir": "in",
        "label": "Championed & collected by Degas",
        "note": "Degas was one of Gauguin's staunchest buyers and defenders in Paris, and Gauguin looked to Degas's crisp, sculptural contours throughout his career."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "Paved the way for Fauvism",
        "note": "Gauguin's flat, unmodulated planes of arbitrary colour helped inspire Matisse and the Fauves to break from realistic hues."
      },
      {
        "targetId": "mp-starry-night",
        "dir": "out",
        "label": "Urged painting from memory",
        "note": "During their 1888 weeks in Arles, Gauguin urged Van Gogh to paint from memory and imagination rather than strict observation—a leap realized in The Starry Night."
      }
    ],
    "sector": 1,
    "ring": 7
  },
  {
    "id": "mp-matisse-woman-hat",
    "localPath": "./assets/masterpieces/matisse-woman-hat.jpg",
    "imageAspect": 0.7343,
    "title": "Woman with a Hat (Femme au chapeau)",
    "artist": "Henri Matisse",
    "date": "1905",
    "medium": "Oil on canvas",
    "widthCm": 59.7,
    "heightCm": 80.6,
    "collection": "San Francisco Museum of Modern Art",
    "frameStyle": "float-maple",
    "isFlagship": true,
    "description": "A portrait of Matisse's wife, Amélie, shown at the 1905 Salon d'Automne in Paris. Its clashing greens, oranges, and violets shocked critics, who dubbed Matisse and his circle les Fauves—'wild beasts.'",
    "connections": [
      {
        "targetId": "mp-signac-les-andelys",
        "dir": "in",
        "label": "Breaking from Pointillism",
        "note": "After spending summer 1904 painting in Pointillist dots with Paul Signac, Matisse exploded pure colour into free expressive patches."
      },
      {
        "targetId": "mp-gauguin-day-of-the-god",
        "dir": "in",
        "label": "Liberated colour",
        "note": "Like Gauguin before him, Matisse used non-naturalistic colour for emotional impact rather than literal observation."
      },
      {
        "targetId": "mp-safavid-shahnama",
        "dir": "in",
        "label": "Persian miniature space",
        "note": "Matisse visited the 1910 Munich exhibition of Islamic art and credited Safavid Persian miniatures with transforming his flat space and pure colour."
      },
      {
        "targetId": "mp-vangogh-self-portrait",
        "dir": "in",
        "label": "Sparked by 1901 Van Gogh show",
        "note": "The landmark 1901 Paris retrospective of Van Gogh's intensely coloured canvases shocked Matisse and his circle, emboldening Woman with a Hat's wild hues."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "'The father of us all' (1899)",
        "note": "In 1899 Matisse stretched his finances to buy Cézanne's Three Bathers, later saying he drew his faith and structural sense of colour from it every day."
      },
      {
        "targetId": "mp-ingres-grande-odalisque",
        "dir": "in",
        "label": "Ingres's expressive arabesque",
        "note": "Matisse looked to Ingres's flattened planes and rhythmic arabesques as proof that great painting serves expressive design rather than literal anatomy."
      },
      {
        "targetId": "mp-fang-ngil-mask",
        "dir": "in",
        "label": "African sculpture in 1906 Paris",
        "note": "Right after the 1905 Fauve scandal, Matisse began collecting Central and West African carvings, admiring their bold conceptual geometry and expressive clarity."
      },
      {
        "targetId": "mp-the-kiss",
        "dir": "out",
        "label": "Fauvist colour reaches Vienna",
        "note": "Klimt encountered Matisse's bold Fauvist colour harmonies in Vienna exhibitions and on his 1909 Paris trip, brightening his late decorative palette."
      },
      {
        "targetId": "mp-composition-8",
        "dir": "out",
        "label": "Praised in Spiritual in Art (1911)",
        "note": "Living in Paris in 1906–07, Kandinsky absorbed Matisse's liberated colour for his Murnau landscapes and hailed Matisse in Concerning the Spiritual in Art as the modern master of colour."
      },
      {
        "targetId": "mp-klee-senecio",
        "dir": "out",
        "label": "Flat decorative colour planes",
        "note": "Matisse's liberation of pure hue and rhythmic pattern helped inform Paul Klee's colourful geometric grids and luminous harmonies at the Bauhaus."
      },
      {
        "targetId": "mp-malevich-suprematist",
        "dir": "out",
        "label": "Matisse in Moscow (1911)",
        "note": "Malevich studied Matisse's bold canvases in Sergei Shchukin's Moscow collection—and felt the shock of Matisse's 1911 Moscow visit—before pushing pure colour into Suprematism."
      },
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "out",
        "label": "Fauvist break with natural hues",
        "note": "In 1908–10 Mondrian broke away from muted Hague School landscapes under the impact of Fauvism's bold hues before distilling red, blue, and yellow into Neoplasticism."
      }
    ],
    "sector": 1,
    "ring": 7
  },
  {
    "id": "mp-american-gothic",
    "localPath": "./assets/masterpieces/american-gothic.jpg",
    "imageAspect": 0.8287,
    "title": "American Gothic",
    "artist": "Grant Wood",
    "date": "1930",
    "medium": "Oil on Beaver Board",
    "widthCm": 65.3,
    "heightCm": 78,
    "collection": "Art Institute of Chicago",
    "license": "Public Domain",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "description": "A farmer and his daughter stand before a house in the 1880s style known as Carpenter Gothic; Wood had seen a similar farmhouse in Eldon, Iowa. His sister and his dentist were the models.",
    "connections": [
      {
        "targetId": "mp-arnolfini-portrait",
        "dir": "in",
        "label": "15th-c. Northern Renaissance model",
        "note": "After visiting Munich in 1928, Wood modeled his crisp brushwork and grave double-portrait format on early Flemish masters."
      },
      {
        "targetId": "mp-durer-self-portrait",
        "dir": "in",
        "label": "Munich's Alte Pinakothek (1928)",
        "note": "While overseeing stained glass in Munich in 1928, Grant Wood studied Dürer and Northern Renaissance panels at the Alte Pinakothek, transforming his style."
      }
    ],
    "sector": 0,
    "ring": 8
  },
  {
    "id": "mp-modigliani-juan-gris",
    "localPath": "./assets/masterpieces/modigliani-juan-gris.jpg",
    "imageAspect": 0.6959,
    "title": "Juan Gris",
    "artist": "Amedeo Modigliani",
    "date": "1915",
    "medium": "Oil on canvas",
    "widthCm": 38.3,
    "heightCm": 55.2,
    "collection": "The Metropolitan Museum of Art, New York",
    "credit": "The Metropolitan Museum of Art (Open Access)",
    "license": "CC0 1.0 (Public Domain)",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "description": "Painted in Paris in 1915, Modigliani's portrait of his friend the Spanish Cubist Juan Gris combines sculpted, elongated facial geometry and quiet poise with crisp dark contours.",
    "connections": [
      {
        "targetId": "mp-el-greco-assumption",
        "dir": "in",
        "label": "Elongated Mannerist proportion",
        "note": "El Greco's austere, stretched verticality echoes in the elongated neck and simplified facial planes of Modigliani's Paris portraits."
      },
      {
        "targetId": "mp-gris-picasso",
        "dir": "in",
        "label": "Montparnasse modernist circle",
        "note": "Modigliani painted his friend Juan Gris in Paris in 1915, translating Cubist angular planes into sculptural portraiture."
      },
      {
        "targetId": "mp-birth-of-venus",
        "dir": "in",
        "label": "Florentine linear rhythm",
        "note": "As an art student in Florence, Modigliani absorbed Botticelli's sinuous linear grace and elongated poise, distilling them into his Paris portraits."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "Cézanne's sculptural poise",
        "note": "Modigliani studied Cézanne's solid, faceted portraits in Paris, blending their sculptural stillness with his own elongated contours and intense eyes."
      },
      {
        "targetId": "mp-ingres-grande-odalisque",
        "dir": "in",
        "label": "Ingres's continuous contour line",
        "note": "Alongside Botticelli and African sculpture, Modigliani echoed Ingres's serene, elongated contours to give sitters like Juan Gris timeless poise."
      },
      {
        "targetId": "mp-fang-ngil-mask",
        "dir": "in",
        "label": "Inspired by Fang & Baule masks",
        "note": "Modigliani's iconic elongated oval face, razor-straight nose ridge, and almond eyes in Juan Gris draw directly on Central and West African masks studied in Paris."
      },
      {
        "targetId": "mp-rivera-history-mexico",
        "dir": "out",
        "label": "Montparnasse companions (1914)",
        "note": "Close friends in 1910s Montparnasse—Modigliani painted Rivera's portrait in 1914—the two shared a devotion to simplified, sculptural human silhouettes."
      }
    ],
    "sector": 3,
    "ring": 7
  },
  {
    "id": "mp-gris-picasso",
    "localPath": "./assets/masterpieces/gris-picasso.jpg",
    "imageAspect": 0.7857,
    "title": "Portrait of Pablo Picasso",
    "artist": "Juan Gris",
    "date": "1912",
    "medium": "Oil on canvas",
    "widthCm": 74.4,
    "heightCm": 93.3,
    "collection": "Art Institute of Chicago",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "description": "Inscribed 'Hommage à Pablo Picasso' at the lower right. Shown at the 1912 Salon des Indépendants, Gris's disciplined grid of cool blue-grey planes reveals Analytical Cubism's debt to Cézanne.",
    "connections": [
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "Built on Cézanne's facets",
        "note": "Cézanne's geometric zones of landscape became the direct foundation for Braque, Picasso, and Gris's Cubist planes."
      },
      {
        "targetId": "mp-fang-ngil-mask",
        "dir": "in",
        "label": "African planes behind Cubism",
        "note": "Working alongside Picasso in Montmartre's Bateau-Lavoir, Juan Gris inherited Cubism's breakthrough—born in part from the geometric clarity of Fang and West African masks."
      },
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "out",
        "label": "Cubist grid → De Stijl",
        "note": "Piet Mondrian absorbed Analytical Cubism's intersecting grid in Paris before distilling it into pure horizontal and vertical lines."
      },
      {
        "targetId": "mp-modigliani-juan-gris",
        "dir": "out",
        "label": "Painted by Modigliani, 1915",
        "note": "Three years later, fellow Paris modernist Amedeo Modigliani painted Gris himself in elongated, sculptural planes."
      },
      {
        "targetId": "mp-malevich-suprematist",
        "dir": "out",
        "label": "Cubism → Suprematism",
        "note": "Kazimir Malevich moved through Analytical Cubism and Cubo-Futurism in 1913–14 before breaking free into pure geometric Suprematism."
      },
      {
        "targetId": "mp-stella-brooklyn-bridge",
        "dir": "out",
        "label": "Paris Cubism → New York (1911–12)",
        "note": "Living in Paris in 1911–12, Joseph Stella associated with the Cubists and Italian Futurists, fusing fractured Cubist structure with Futurist light beams in Brooklyn Bridge."
      },
      {
        "targetId": "mp-demuth-figure-5",
        "dir": "out",
        "label": "Cubist facets → Precisionism",
        "note": "Charles Demuth lived in Paris (1912–14) and absorbed Analytical Cubism's interlocking planes, sharpening them into American Precisionism in I Saw the Figure 5 in Gold."
      },
      {
        "targetId": "mp-klee-senecio",
        "dir": "out",
        "label": "Klee's 1912 Paris visit",
        "note": "Visiting Paris in 1912, Paul Klee saw Cubist canvases firsthand and integrated their faceted geometric construction into his poetic portraits like Senecio."
      },
      {
        "targetId": "mp-duchamp-fountain-1917",
        "dir": "out",
        "label": "Puteaux Cubism → Dada readymade",
        "note": "Associated with the Puteaux Cubists in 1911–12, Duchamp pushed Cubist fragmentation into Nude Descending a Staircase before leaping beyond painting altogether with Fountain."
      },
      {
        "targetId": "mp-rivera-history-mexico",
        "dir": "out",
        "label": "Montparnasse Cubist years (1913–17)",
        "note": "Rivera painted Cubist canvases in Montparnasse alongside Juan Gris and Picasso (1913–17), later weaving Cubist compressed planes into his public Mexican murals."
      },
      {
        "targetId": "mp-gorky-golden-brown",
        "dir": "out",
        "label": "Synthetic Cubism in 1930s New York",
        "note": "Throughout the 1930s Gorky studied Synthetic Cubism's flat, interlocking planes closely before dissolving them into fluid organic abstraction."
      }
    ],
    "sector": 3,
    "ring": 7
  },
  {
    "id": "mp-mondrian-composition-1921",
    "localPath": "./assets/masterpieces/mondrian-composition-1921.jpg",
    "imageAspect": 0.9936,
    "title": "Composition",
    "artist": "Piet Mondrian",
    "date": "1921",
    "medium": "Oil on canvas",
    "widthCm": 49.5,
    "heightCm": 49.5,
    "collection": "The Metropolitan Museum of Art, New York",
    "frameStyle": "float-maple",
    "isFlagship": false,
    "description": "An early mature Neoplasticist grid reducing painting to black perpendicular lines, white-grey grounds, and flat rectangles of red, blue, and pale yellow—eliminating depicted objects altogether.",
    "connections": [
      {
        "targetId": "mp-gris-picasso",
        "dir": "in",
        "label": "Distilled from Cubism",
        "note": "Mondrian worked through Analytical Cubism's faceted grids in Paris (1911–14) before purifying them into De Stijl geometry."
      },
      {
        "targetId": "mp-grande-jatte",
        "dir": "in",
        "label": "1908–09 Pointillist phase",
        "note": "Mondrian's path out of muted Dutch realism began in 1908–09 with Pointillist dots and pure primary colour touches learned from Seurat and Neo-Impressionism."
      },
      {
        "targetId": "mp-signac-les-andelys",
        "dir": "in",
        "label": "Divisionist pure-colour step",
        "note": "Through Dutch Luminism, Mondrian absorbed Signac's divisionist pure-colour theory in 1908–10, a decisive step toward reducing his palette to pure primaries."
      },
      {
        "targetId": "mp-starry-night",
        "dir": "in",
        "label": "Van Gogh's expressive colour (1908)",
        "note": "Before Cubism, Mondrian broke from Dutch naturalism under Van Gogh's spell, adopting vivid unmixed hues and vibrating linear rhythms in 1908–09."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "in",
        "label": "Fauvist colour liberation",
        "note": "Mondrian's 1908–10 break into blazing non-naturalistic colour drew directly on Fauvism's revolution before Cubism and De Stijl purified it into primary rectangles."
      },
      {
        "targetId": "mp-malevich-suprematist",
        "dir": "in",
        "label": "Parallel pioneers of pure geometry",
        "note": "Working alongside the same 1910s–20s avant-garde currents as Malevich's Suprematism, Mondrian pursued an austere non-objective art of flat coloured planes on white."
      },
      {
        "targetId": "mp-hilma-ten-largest-5",
        "dir": "in",
        "label": "Shared Theosophical abstraction",
        "note": "Like Hilma af Klint in Stockholm a few years earlier, Mondrian turned to Theosophical ideas of universal duality and cosmic order on his path to pure geometry."
      },
      {
        "targetId": "mp-algorithmic-plotter-1968",
        "dir": "out",
        "label": "De Stijl → algorithmic code",
        "note": "Pioneers of 1960s computer art explicitly translated Mondrian's geometric grids into mathematical plotter rules."
      },
      {
        "targetId": "mp-composition-8",
        "dir": "out",
        "label": "De Stijl meets Weimar Bauhaus",
        "note": "Through Theo van Doesburg's 1921–22 Weimar workshops and Bauhaus publications, Mondrian's De Stijl geometric rigor intersected directly with Kandinsky's 1923 Bauhaus period."
      },
      {
        "targetId": "mp-generative-harmonic-2026",
        "dir": "out",
        "label": "Mathematical balance → 2026 code",
        "note": "Mondrian's century-old search for universal mathematical proportion in pure abstract form reverberates in contemporary algorithmic and shader-based generative art."
      }
    ],
    "sector": 2,
    "ring": 8
  },
  {
    "id": "mp-composition-8",
    "localPath": "./assets/masterpieces/composition-8.jpg",
    "imageAspect": 1.4333,
    "title": "Composition 8",
    "artist": "Wassily Kandinsky",
    "date": "1923",
    "medium": "Oil on canvas",
    "widthCm": 201,
    "heightCm": 140,
    "collection": "Solomon R. Guggenheim Museum, New York",
    "frameStyle": "float-maple",
    "isFlagship": true,
    "description": "Painted in July 1923, soon after Kandinsky joined the Bauhaus. Circles, triangles, lines and grids float on a pale ground with no horizon and no recognisable object.",
    "connections": [
      {
        "targetId": "mp-monet-wheatstacks",
        "dir": "in",
        "label": "Sparked by Monet's Haystacks",
        "note": "In his Reminiscences, Kandinsky recalled how seeing a Monet Haystack in Moscow in 1896 convinced him painting did not need a subject."
      },
      {
        "targetId": "mp-klee-senecio",
        "dir": "in",
        "label": "Bauhaus colleagues in Weimar",
        "note": "Kandinsky and Paul Klee taught side by side at the Weimar Bauhaus, trading colour-theory lectures and geometric experiments."
      },
      {
        "targetId": "mp-starry-night",
        "dir": "in",
        "label": "Van Gogh's emotional colour",
        "note": "Kandinsky's leap from landscape into emotional colour harmony drew strength from Van Gogh's passionate, non-naturalistic brushwork seen in Munich and Paris."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "in",
        "label": "Fauvist colour → Murnau & Bauhaus",
        "note": "Kandinsky saw Fauvism firsthand in Paris (1906–07) and celebrated Matisse's autonomous colour in Concerning the Spiritual in Art on his road to pure abstraction."
      },
      {
        "targetId": "mp-malevich-suprematist",
        "dir": "in",
        "label": "Moscow avant-garde & Suprematism",
        "note": "Working alongside Malevich in Moscow (1918–21) before joining the Bauhaus, Kandinsky shifted from fluid early abstractions to the crisp floating geometry of Composition 8."
      },
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "in",
        "label": "De Stijl dialogue at Weimar",
        "note": "De Stijl's geometric clarity—brought directly to Weimar in 1921–22—reinforced Kandinsky's Bauhaus turn toward crisp perpendiculars, circles, and primary hues."
      },
      {
        "targetId": "mp-hilma-ten-largest-5",
        "dir": "in",
        "label": "Parallel Theosophical pioneer (1907)",
        "note": "Both Hilma af Klint (from 1906) and Kandinsky (from 1910–11) drew on Rudolf Steiner and Theosophy to invent pure non-objective colour-and-geometry painting."
      },
      {
        "targetId": "mp-algorithmic-plotter-1968",
        "dir": "out",
        "label": "Bauhaus grammar → computer art",
        "note": "Kandinsky's geometric theory of point, line, and plane became a foundational reference for early algorithmic artists."
      },
      {
        "targetId": "mp-generative-harmonic-2026",
        "dir": "out",
        "label": "Point, line & vector flow fields",
        "note": "Kandinsky's Bauhaus treatise Point and Line to Plane articulated a formal grammar of dynamic curves and intersecting vectors still echoed in modern flow-field art."
      },
      {
        "targetId": "mp-gorky-golden-brown",
        "dir": "out",
        "label": "Lyrical abstraction → New York School",
        "note": "Studying Kandinsky's free-floating colour improvisations in New York museums, Gorky blended Kandinsky's lyrical spontaneity with Surrealist automatism to launch Abstract Expressionism."
      }
    ],
    "sector": 2,
    "ring": 8
  },
  {
    "id": "mp-fighting-temeraire",
    "localPath": "./assets/masterpieces/fighting-temeraire.jpg",
    "imageAspect": 1.346,
    "title": "The Fighting Temeraire",
    "artist": "J. M. W. Turner",
    "date": "1839",
    "medium": "Oil on canvas",
    "widthCm": 121.6,
    "heightCm": 90.7,
    "collection": "The National Gallery, London",
    "frameStyle": "gilt",
    "isFlagship": false,
    "description": "The warship Temeraire, which fought at Trafalgar in 1805, is towed up the Thames by a steam tug in 1838 on her way to be broken up.",
    "connections": [
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "in",
        "label": "Rubens's blazing atmospheric colour",
        "note": "Turner studied Rubens's glowing skies and dynamic brushwork in London and Antwerp, pushing Rubens's golden radiance into pure Romantic light."
      },
      {
        "targetId": "mp-impression-sunrise",
        "dir": "out",
        "label": "Studied by Monet in London",
        "note": "Monet studied Turner's glowing atmospheric skies at London's National Gallery in 1870–71."
      },
      {
        "targetId": "mp-cole-oxbow",
        "dir": "out",
        "label": "Romantic sublime to America",
        "note": "Thomas Cole visited London in 1829–31, studied Turner’s dramatic skies and light, and carried the Romantic sublime to the Hudson River School."
      },
      {
        "targetId": "mp-jwst-cosmic-cliffs-2022",
        "dir": "out",
        "label": "Atmospheric Sublime → deep space",
        "note": "Turner's luminous skies established a visual language of cosmic awe still invoked in modern space-telescope imagery."
      },
      {
        "targetId": "mp-monet-gare-saint-lazare",
        "dir": "out",
        "label": "Steam & rail after Turner",
        "note": "Having studied Turner's luminous steam and atmosphere in London (1870–71), Monet turned Paris's Gare Saint-Lazare into a glowing modern cathedral of locomotive smoke."
      },
      {
        "targetId": "mp-monet-wheatstacks",
        "dir": "out",
        "label": "Dissolving form into pure light",
        "note": "Turner's late dissolution of solid landmarks into shimmering atmospheric colour—studied by Monet in London—resonated across Monet's 1890s colour-and-weather series."
      },
      {
        "targetId": "mp-hubble-pillars-1995",
        "dir": "out",
        "label": "Romantic Sublime → Hubble nebulae",
        "note": "Astronomers and art historians have linked Hubble's glowing false-colour nebulae directly to the 19th-century Romantic landscape Sublime pioneered by Turner."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "out",
        "label": "Studied in London (1870–71)",
        "note": "During their 1870–71 refuge in London, Pissarro and Monet studied Turner's luminous atmospheric colour at the National Gallery, brightening Pissarro's subsequent landscapes."
      }
    ],
    "sector": 1,
    "ring": 5
  },
  {
    "id": "mp-whistlers-mother",
    "localPath": "./assets/masterpieces/whistlers-mother.jpg",
    "imageAspect": 1.1238,
    "title": "Arrangement in Grey and Black No. 1 (Whistler's Mother)",
    "artist": "James McNeill Whistler",
    "date": "1871",
    "medium": "Oil on canvas",
    "widthCm": 162.4,
    "heightCm": 144.3,
    "collection": "Musée d'Orsay, Paris",
    "frameStyle": "modern-black",
    "isFlagship": false,
    "description": "Whistler titled this portrait of his mother as an arrangement of tones. The framed print on the wall is his own etching of the Thames, Black Lion Wharf.",
    "connections": [
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "Japanese print composition",
        "note": "Whistler collected Edo woodblock prints and adapted their flattened space and asymmetrical balance."
      },
      {
        "targetId": "mp-las-meninas",
        "dir": "in",
        "label": "Velázquez's tonal restraint",
        "note": "Whistler admired Velázquez's subtle harmonies of grey, black, and muted flesh tones."
      },
      {
        "targetId": "mp-hiroshige-plum-garden",
        "dir": "in",
        "label": "Collected Hiroshige's Edo views",
        "note": "Whistler's austere cropped curtain, framed print, and flattened room owe much to his avid collection of Hiroshige's Edo woodblock compositions."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "1863 Salon des Refusés comrades",
        "note": "Close friends in 1860s Paris after shaking the 1863 Salon des Refusés together, Whistler and Manet shared Velázquez-inspired blacks, greys, and flattened space."
      },
      {
        "targetId": "mp-courbet-painters-studio",
        "dir": "in",
        "label": "Early mentor & Trouville companion",
        "note": "Before forging his austere tonal Arrangements, Whistler trained in Courbet's Realist circle and painted alongside Courbet on the Normandy coast in 1865."
      },
      {
        "targetId": "mp-sargent-swinton",
        "dir": "out",
        "label": "Tite Street studio successor (1886)",
        "note": "Whistler encouraged young Sargent to settle in London; in 1886 Sargent moved directly into Whistler's former studio on Tite Street in Chelsea."
      },
      {
        "targetId": "mp-the-kiss",
        "dir": "out",
        "label": "Exhibited at Vienna Secession",
        "note": "Klimt and the Vienna Secession brought Whistler's refined tonal harmonies and decorative framing to Vienna in their landmark international shows after 1898."
      }
    ],
    "sector": 0,
    "ring": 6
  },
  {
    "id": "mp-arnolfini-portrait",
    "localPath": "./assets/masterpieces/arnolfini-portrait.jpg",
    "imageAspect": 0.731,
    "title": "The Arnolfini Portrait",
    "artist": "Jan van Eyck",
    "date": "1434",
    "medium": "Oil on oak panel",
    "widthCm": 60,
    "heightCm": 82.2,
    "collection": "The National Gallery, London",
    "frameStyle": "dark-wood",
    "isFlagship": false,
    "description": "A couple in a furnished room. A convex mirror on the back wall shows two figures in the doorway, and above it Van Eyck wrote in Latin: Jan van Eyck was here, 1434.",
    "connections": [
      {
        "targetId": "mp-limbourg-october",
        "dir": "in",
        "label": "Franco-Flemish illumination",
        "note": "The Limbourg Brothers' razor-sharp miniature realism and cast shadows immediately preceded Van Eyck's oil panels."
      },
      {
        "targetId": "mp-las-meninas",
        "dir": "out",
        "label": "Hung in Velázquez's palace",
        "note": "By 1599 this panel hung in Madrid's royal Alcázar, where Velázquez served as curator of the king's collection."
      },
      {
        "targetId": "mp-american-gothic",
        "dir": "out",
        "label": "Model for Grant Wood (1930)",
        "note": "Grant Wood studied 15th-century Flemish portraits in Munich in 1928 and adapted their crisp detail for American Gothic."
      },
      {
        "targetId": "mp-durer-self-portrait",
        "dir": "out",
        "label": "Flemish oil precision goes to Germany",
        "note": "Dürer inherited early Netherlandish oil glazing and traveled to Ghent in 1521 specifically to study Van Eyck's Ghent Altarpiece, calling it 'deeply thoughtful.'"
      },
      {
        "targetId": "mp-mona-lisa",
        "dir": "out",
        "label": "Translucent oil glazes reach Italy",
        "note": "The layered oil-on-panel glazing perfected in Flanders by Van Eyck spread gradually south to Italy, enabling the smoky tonal transitions of Leonardo's sfumato."
      },
      {
        "targetId": "mp-titian-bacchus",
        "dir": "out",
        "label": "Flemish oil technique in Venice",
        "note": "Netherlandish oil painting reached Venice in the 1470s via Antonello da Messina, giving Titian and the Venetians the glowing layered glazes behind colorito."
      },
      {
        "targetId": "mp-pearl-earring",
        "dir": "out",
        "label": "Low Countries optical realism",
        "note": "Van Eyck's crystalline observation of light on pearls, brass, and fabric set the Netherlandish optical benchmark perfected two centuries later by Vermeer."
      },
      {
        "targetId": "mp-bosch-earthly-delights",
        "dir": "out",
        "label": "Netherlandish oil-on-oak craft",
        "note": "Bosch worked in the same 15th-century Low Countries oil-on-oak panel tradition pioneered by Jan van Eyck, turning crystalline glaze realism toward visionary allegory."
      }
    ],
    "sector": 2,
    "ring": 3
  },
  {
    "id": "mp-two-sisters",
    "localPath": "./assets/masterpieces/two-sisters.jpg",
    "imageAspect": 0.8059,
    "title": "Two Sisters (On the Terrace)",
    "artist": "Pierre-Auguste Renoir",
    "date": "1881",
    "medium": "Oil on canvas",
    "widthCm": 80.9,
    "heightCm": 100.4,
    "collection": "Art Institute of Chicago",
    "frameStyle": "gilt",
    "isFlagship": false,
    "description": "Set on the terrace of the Restaurant Fournaise at Chatou, on the Seine. Despite the title, Renoir's two models were not sisters.",
    "sector": 1,
    "ring": 6,
    "connections": [
      {
        "targetId": "mp-school-of-athens",
        "dir": "in",
        "label": "Renoir's 1881 turn toward Raphael",
        "note": "Shortly after painting Two Sisters in 1881, Renoir journeyed to Italy, where studying Raphael's frescoes sparked a disciplined shift toward crisp linear contour."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "in",
        "label": "Delacroix's glowing colourist model",
        "note": "Renoir copied Delacroix at the Louvre and drew on his rich, uninhibited reds and luminous shadows when painting sunlit modern life in Two Sisters."
      },
      {
        "targetId": "mp-monet-sainte-adresse",
        "dir": "in",
        "label": "Painted beside Monet on the Seine",
        "note": "Renoir and Monet forged early Impressionism shoulder to shoulder along the Seine at La Grenouillère in 1869, sharing the luminous outdoor palette seen in Two Sisters."
      },
      {
        "targetId": "mp-monet-bennecourt",
        "dir": "in",
        "label": "Shared Seine plein-air breakthroughs",
        "note": "Renoir painted Two Sisters on a Seine terrace at Chatou, extending the vibrant riverbank sunlight he and Monet pioneered together in the late 1860s."
      },
      {
        "targetId": "mp-paris-street",
        "dir": "in",
        "label": "Close friend & patron Caillebotte",
        "note": "Exhibiting together in the Impressionist shows, Renoir relied on Caillebotte's patronage and friendship; Caillebotte's bequest later anchored Renoir's place in the Musée d'Orsay."
      },
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "in",
        "label": "Louvre studies after Rubens",
        "note": "Renoir deeply admired Rubens's luminous, joyous brushwork at the Louvre, echoing his warm reds and radiant skin tones in Impressionist works like Two Sisters."
      },
      {
        "targetId": "mp-ingres-grande-odalisque",
        "dir": "in",
        "label": "Inspiring Renoir's turn to crisp line",
        "note": "Soon after painting Two Sisters, Renoir sought stronger classical contour—looking directly to Ingres and Raphael to tighten his radiant Impressionist brushwork."
      },
      {
        "targetId": "mp-courbet-painters-studio",
        "dir": "in",
        "label": "Early Realist paint substance",
        "note": "Before his palette blossomed into sunlit pinks and blues, Renoir absorbed Courbet's rich material brushwork and candid eye for contemporary French life."
      },
      {
        "targetId": "mp-grande-jatte",
        "dir": "out",
        "label": "Admired by young Seurat",
        "note": "Before painting La Grande Jatte, Seurat closely admired Renoir's luminous palette and sunlit Seine-bank leisure scenes while developing his optical dot system."
      },
      {
        "targetId": "mp-cassatt-childs-bath",
        "dir": "out",
        "label": "Impressionist domestic scenes",
        "note": "Fellow exhibitors in the Paris Impressionist shows, Renoir and Cassatt both turned vibrant broken colour toward intimate portraits of women and children."
      }
    ]
  },
  {
    "id": "mp-vangogh-self-portrait",
    "localPath": "./assets/masterpieces/vangogh-self-portrait.jpg",
    "imageAspect": 0.7848,
    "title": "Self-Portrait",
    "artist": "Vincent van Gogh",
    "date": "1887",
    "medium": "Oil on artist's board, mounted on cradled panel",
    "widthCm": 32.5,
    "heightCm": 41,
    "collection": "Art Institute of Chicago",
    "frameStyle": "warm-oak",
    "isFlagship": false,
    "description": "One of at least twenty-four self-portraits Van Gogh made during his two years in Paris. Its dabbed brushwork is his response to Seurat's pointillist technique in La Grande Jatte.",
    "connections": [
      {
        "targetId": "mp-grande-jatte",
        "dir": "in",
        "label": "Response to Seurat",
        "note": "Painted in Paris using rhythmic, contrasting colour dashes directly inspired by Seurat's pointillist method."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "in",
        "label": "Rembrandt's self-portrait legacy",
        "note": "Revering Rembrandt after visiting the Rijksmuseum in 1885, Van Gogh adopted his Dutch predecessor's intense practice of painting repeated self-portraits."
      },
      {
        "targetId": "mp-signac-les-andelys",
        "dir": "in",
        "label": "Painted with Signac at Asnières",
        "note": "During his 1886–88 Paris stay, Van Gogh painted alongside Paul Signac at Asnières, translating Signac's divisionist dashes into rhythmic haloed brushwork."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "in",
        "label": "Pissarro brightened Van Gogh's palette",
        "note": "Meeting Pissarro in Paris in 1886 helped liberate Van Gogh from dark Dutch earth pigments, pushing him toward the vibrant colour harmonies of his 1887 self-portrait."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "1901 Paris Van Gogh retrospective",
        "note": "Seeing Van Gogh's blazing portraits at the 1901 Bernheim-Jeune retrospective in Paris helped ignite Matisse and the Fauves' fearless expressive colour."
      }
    ],
    "sector": 2,
    "ring": 6
  },
  {
    "id": "mp-cezanne-marseille",
    "localPath": "./assets/masterpieces/cezanne-marseille.jpg",
    "imageAspect": 1.2474,
    "title": "The Bay of Marseille, Seen from L'Estaque",
    "artist": "Paul Cézanne",
    "date": "c. 1885",
    "medium": "Oil on canvas",
    "widthCm": 100.6,
    "heightCm": 80.2,
    "collection": "Art Institute of Chicago",
    "frameStyle": "float-maple",
    "isFlagship": false,
    "description": "One of more than a dozen views of the bay that Cézanne painted in the 1880s. He divided the canvas into four zones: architecture, water, mountain and sky.",
    "connections": [
      {
        "targetId": "mp-titian-bacchus",
        "dir": "in",
        "label": "Studied Venetian colour at the Louvre",
        "note": "Calling the Louvre 'the book from which we learn to read,' Cézanne copied Titian and the Venetians to master structural colour over academic outline."
      },
      {
        "targetId": "mp-el-greco-assumption",
        "dir": "in",
        "label": "Cézanne's copy after El Greco",
        "note": "Cézanne admired El Greco's expressive distortion and faceted drapery, making a celebrated oil study after a portrait then attributed to El Greco in the 1880s."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "in",
        "label": "Cézanne's reverence for Delacroix",
        "note": "Cézanne copied Delacroix repeatedly and dreamed of painting his Apotheosis, building on Delacroix's belief that colour itself could construct form."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "Inspired by Manet's Salon defiance",
        "note": "Early in Paris, Cézanne rallied behind Manet's break from academic finish, responding directly to Manet's Olympia before forging his own structured colour planes."
      },
      {
        "targetId": "mp-monet-bennecourt",
        "dir": "in",
        "label": "Admired Monet's outdoor vision",
        "note": "Though Cézanne sought firmer geometry than Impressionism's fleeting light, he visited Monet at Giverny and praised him as 'only an eye, but my God what an eye!'"
      },
      {
        "targetId": "mp-impression-sunrise",
        "dir": "in",
        "label": "Exhibited at 1874 Nadar show",
        "note": "Showing alongside Monet at the 1874 First Impressionist Exhibition, Cézanne adopted bright outdoor colour while seeking to make Impressionism 'solid and durable.'"
      },
      {
        "targetId": "mp-paris-street",
        "dir": "in",
        "label": "Collected by Gustave Caillebotte",
        "note": "Caillebotte was among the very few contemporaries to buy Cézanne's L'Estaque landscapes, bequeathing them to France in 1894 alongside Monet and Renoir."
      },
      {
        "targetId": "mp-michelangelo-creation-adam",
        "dir": "in",
        "label": "Drew after Michelangelo at the Louvre",
        "note": "In his notebooks and Louvre sketchbooks, Cézanne studied Michelangelo's muscular volumes to give his modern landscapes and bathers enduring structural weight."
      },
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "in",
        "label": "Louvre studies of Rubens's rhythm",
        "note": "Cézanne drew repeatedly after Rubens at the Louvre, admiring how Rubens orchestrated dynamic rhythms and glowing colour across monumental compositions."
      },
      {
        "targetId": "mp-courbet-painters-studio",
        "dir": "in",
        "label": "Early debt to Courbet's solid weight",
        "note": "Cézanne began his career wielding a palette knife after Courbet, carrying Courbet's quest for rock-solid pictorial weight into his mature Provence landscapes."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "in",
        "label": "'Pupil of Pissarro' at Pontoise",
        "note": "Calling Pissarro 'humble and colossal,' Cézanne painted shoulder to shoulder with him at Pontoise in 1872–74, learning the luminous outdoor colour planes behind The Bay of Marseille."
      },
      {
        "targetId": "mp-gris-picasso",
        "dir": "out",
        "label": "Foundation of Cubism",
        "note": "Cézanne's faceted, geometric landscape zones inspired Braque, Picasso, and Juan Gris to fracture space into Cubist planes."
      },
      {
        "targetId": "mp-gauguin-day-of-the-god",
        "dir": "out",
        "label": "Gauguin's 'exceptional pearl'",
        "note": "Gauguin owned Cézanne's Still Life with Fruit Dish, calling it 'a pearl of exceptional quality,' and adapted Cézanne's flattened perspective and structural colour planes."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "Matisse bought Cézanne (1899)",
        "note": "Though nearly penniless in 1899, Matisse bought Cézanne's Three Bathers and kept it for 37 years, famously calling Cézanne 'the father of us all.'"
      },
      {
        "targetId": "mp-klee-senecio",
        "dir": "out",
        "label": "Klee's 'teacher par excellence'",
        "note": "After seeing more than a dozen Cézanne canvases at the 1909 Munich Secession, Paul Klee wrote in his diary: 'Cézanne is a teacher par excellence for me.'"
      },
      {
        "targetId": "mp-modigliani-juan-gris",
        "dir": "out",
        "label": "Sculptural stillness of faces",
        "note": "Modigliani deeply admired Cézanne's monumental portraits in Paris, telling Chaïm Soutine that he sought Cézanne's sculptural quietude while giving his own sitters a piercing gaze."
      },
      {
        "targetId": "mp-malevich-suprematist",
        "dir": "out",
        "label": "Cézanne in Moscow collections",
        "note": "Before inventing Suprematism, Malevich studied Cézanne's geometric planes in Moscow's Shchukin and Morozov collections and placed Cézanne at the root of his modernist theory charts."
      },
      {
        "targetId": "mp-demuth-figure-5",
        "dir": "out",
        "label": "Cézanne's planes in America",
        "note": "Charles Demuth studied Cézanne in Paris and New York, emerging from a Cézanne-inspired watercolor phase into the crisp fractured planes of Precisionism."
      },
      {
        "targetId": "mp-duchamp-fountain-1917",
        "dir": "out",
        "label": "From Cézanne's planes to Dada",
        "note": "Before rejecting 'retinal' painting for readymades, young Duchamp absorbed Cézanne's fractured space and moved through Cubism in Paris."
      },
      {
        "targetId": "mp-rivera-history-mexico",
        "dir": "out",
        "label": "Cézanne's structural rhythm in Paris",
        "note": "Living in Paris for a decade (1911–21), Rivera closely studied Cézanne's geometric weight and carried its sculptural unity into his vast Mexican frescoes."
      },
      {
        "targetId": "mp-gorky-golden-brown",
        "dir": "out",
        "label": "Gorky's Cézanne apprenticeship (1927)",
        "note": "Young Gorky apprenticed himself directly to Cézanne—painting Landscape in the Manner of Cézanne (1927)—to master structural space before leaping into abstraction."
      }
    ],
    "sector": 1,
    "ring": 6
  },
  {
    "id": "mp-monet-gare-saint-lazare",
    "localPath": "./assets/masterpieces/monet-gare-saint-lazare.jpg",
    "imageAspect": 1.3319,
    "title": "Arrival of the Normandy Train, Gare Saint-Lazare",
    "artist": "Claude Monet",
    "date": "1877",
    "medium": "Oil on canvas",
    "widthCm": 80.2,
    "heightCm": 60.3,
    "collection": "Art Institute of Chicago",
    "frameStyle": "modern-black",
    "isFlagship": false,
    "description": "One of twelve paintings Monet made of the Gare Saint-Lazare in Paris, showing locomotive steam trapped beneath the glass-and-iron train shed.",
    "sector": 1,
    "ring": 6,
    "connections": [
      {
        "targetId": "mp-fighting-temeraire",
        "dir": "in",
        "label": "Turner's atmospheric steam & light",
        "note": "After studying Turner in London during 1870–71, Monet echoed Turner's dramatic fusion of industrial steam and dissolving sunlight inside Gare Saint-Lazare."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "Following Manet's Railway (1873)",
        "note": "Four years after Manet painted steam rising behind the iron fence of Gare Saint-Lazare, Monet set up his easel right inside the glass-and-iron train shed."
      },
      {
        "targetId": "mp-paris-street",
        "dir": "out",
        "label": "1877 Third Impressionist Exhibition",
        "note": "Painted steps from each other around Paris's Gare Saint-Lazare, both debuted at the 1877 Impressionist show—where Caillebotte bought three of Monet's station paintings."
      }
    ]
  },
  {
    "id": "mp-monet-wheatstacks",
    "localPath": "./assets/masterpieces/monet-wheatstacks.jpg",
    "imageAspect": 1.6925,
    "title": "Stacks of Wheat (End of Summer)",
    "artist": "Claude Monet",
    "date": "1890–91",
    "medium": "Oil on canvas",
    "widthCm": 100.5,
    "heightCm": 60,
    "collection": "Art Institute of Chicago",
    "frameStyle": "warm-oak",
    "isFlagship": false,
    "description": "From the series Monet painted of the grain stacks outside his farmhouse at Giverny. He showed fifteen of them together in Paris in May 1891.",
    "connections": [
      {
        "targetId": "mp-fighting-temeraire",
        "dir": "in",
        "label": "Atmospheric light after Turner",
        "note": "Monet's study of Turner in London helped push his series paintings toward pure atmospheric haze, where shifting daylight outweighs solid objects."
      },
      {
        "targetId": "mp-composition-8",
        "dir": "out",
        "label": "Kandinsky's 1896 epiphany",
        "note": "Standing before a Monet Haystack in Moscow in 1896, Kandinsky realised a painting could move him without a recognisable object."
      },
      {
        "targetId": "mp-the-kiss",
        "dir": "out",
        "label": "Monet at the 1903 Secession",
        "note": "Klimt studied Monet's luminous paintings at the 1903 Vienna Secession Impressionist survey, adapting Monet's dense woven dabs and square canvas format."
      }
    ],
    "sector": 1,
    "ring": 7
  },
  {
    "id": "mp-monet-bennecourt",
    "localPath": "./assets/masterpieces/monet-bennecourt.jpg",
    "imageAspect": 1.2384,
    "title": "On the Bank of the Seine, Bennecourt",
    "artist": "Claude Monet",
    "date": "1868",
    "medium": "Oil on canvas",
    "widthCm": 100.7,
    "heightCm": 81.5,
    "collection": "Art Institute of Chicago",
    "frameStyle": "warm-oak",
    "isFlagship": false,
    "description": "Monet's future wife, Camille Doncieux, sits on an island in the Seine, looking toward the hamlet of Gloton near Bennecourt.",
    "sector": 1,
    "ring": 6,
    "connections": [
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "Modern brushwork from Manet's circle",
        "note": "Painted at the height of Monet's exchange with Manet's Paris circle, Bennecourt pairs crisp sunlit planes with bold, immediate outdoor observation."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "out",
        "label": "Plein-air Seine companions",
        "note": "Painted a year before Monet and Renoir worked side by side at La Grenouillère, Bennecourt's sunlit riverbank anticipates the sparkling Seine terrace of Renoir's Two Sisters."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "'Only an eye, but what an eye!'",
        "note": "Cézanne remained deeply impressed by Monet's outdoor vision—visiting him at Giverny in 1894 and calling Monet 'only an eye, but my God what an eye!'"
      }
    ]
  },
  {
    "id": "mp-monet-sainte-adresse",
    "localPath": "./assets/masterpieces/monet-sainte-adresse.jpg",
    "imageAspect": 1.3529,
    "title": "The Beach at Sainte-Adresse",
    "artist": "Claude Monet",
    "date": "1867",
    "medium": "Oil on canvas",
    "widthCm": 102.5,
    "heightCm": 75.8,
    "collection": "Art Institute of Chicago",
    "frameStyle": "warm-oak",
    "isFlagship": false,
    "description": "Painted when Monet stayed with his aunt at Sainte-Adresse, near Le Havre. Technical study shows that it began as a scene of yachts and tourists and became one of local fishing boats.",
    "sector": 1,
    "ring": 6,
    "connections": [
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "Early Japonisme at Sainte-Adresse",
        "note": "Painted in 1867 during Monet's first wave of enthusiasm for Hokusai, his Normandy coast pictures embrace bold horizontal zoning and crisp graphic silhouettes."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "Inspired by Manet's modern eye",
        "note": "Part of Manet's Café Guerbois circle, Monet drew courage from Manet's crisp tonal contrasts and unsentimental scenes of contemporary French life."
      },
      {
        "targetId": "mp-courbet-painters-studio",
        "dir": "in",
        "label": "Early Normandy Realism from Courbet",
        "note": "Before Impressionism dissolved forms into bright broken flecks, young Monet looked to Courbet's bold coastal horizons and robust physical paint handling."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "out",
        "label": "La Grenouillère partners (1869)",
        "note": "Close friends from Gleyre's studio, Monet and Renoir set up their easels side by side on the Seine in 1869, inventing Impressionism's shimmering broken brushwork together."
      }
    ]
  },
  {
    "id": "mp-sargent-swinton",
    "localPath": "./assets/masterpieces/sargent-swinton.jpg",
    "imageAspect": 0.5312,
    "title": "Mrs. George Swinton (Elizabeth Ebsworth)",
    "artist": "John Singer Sargent",
    "date": "1897",
    "medium": "Oil on canvas",
    "widthCm": 124,
    "heightCm": 231,
    "collection": "Art Institute of Chicago",
    "frameStyle": "gilt",
    "isFlagship": false,
    "description": "Sargent's full-length portrait of Elizabeth Swinton, a celebrated amateur singer, with her gown described in loose, impressionistic brushstrokes.",
    "connections": [
      {
        "targetId": "mp-las-meninas",
        "dir": "in",
        "label": "Studied Velázquez in Madrid",
        "note": "Sargent copied Velázquez's canvases at the Prado and carried that fluid, economical brushwork into his portraits."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "Manet's direct Paris brushwork",
        "note": "Alongside Velázquez, Manet's bravura alla prima paint handling in 1870s Paris helped shape Sargent's fluid, confident portrait technique."
      },
      {
        "targetId": "mp-impression-sunrise",
        "dir": "in",
        "label": "Visited Monet at Giverny (1885)",
        "note": "After painting beside Monet at Giverny in 1885, Sargent infused his portraits—like the shimmering gown of Mrs. George Swinton—with loose Impressionist brushwork."
      },
      {
        "targetId": "mp-whistlers-mother",
        "dir": "in",
        "label": "Moved into Whistler's London studio",
        "note": "Encouraged by Whistler to relocate to London after Paris's Madame X scandal, Sargent took over Whistler's Tite Street studio in 1886."
      },
      {
        "targetId": "mp-goya-third-of-may",
        "dir": "in",
        "label": "Madrid encounter with Goya (1879)",
        "note": "Studying at the Prado in 1879, Sargent absorbed Goya's flashing tonal contrasts and theatrical poise alongside Velázquez."
      },
      {
        "targetId": "mp-degas-dance-class",
        "dir": "in",
        "label": "Degas's daring modern composition",
        "note": "Exposed to Degas's exhibitions in Paris, Sargent absorbed his flair for dramatic spotlighting and lively, asymmetric portraiture."
      }
    ],
    "sector": 0,
    "ring": 7
  },
  {
    "id": "mp-stella-brooklyn-bridge",
    "localPath": "./assets/masterpieces/stella-brooklyn-bridge.jpg",
    "imageAspect": 0.9044,
    "title": "Brooklyn Bridge",
    "artist": "Joseph Stella",
    "date": "1919–20",
    "medium": "Oil on canvas",
    "widthCm": 194.6,
    "heightCm": 215.3,
    "collection": "Yale University Art Gallery, New Haven",
    "license": "Public Domain",
    "frameStyle": "modern-black",
    "isFlagship": false,
    "description": "Inspired by Italian Futurism and the soaring Gothic arches and steel cables of New York's Brooklyn Bridge, Stella turned modern urban engineering into a nocturnal shrine of diagonal light beams.",
    "sector": 0,
    "ring": 8,
    "connections": [
      {
        "targetId": "mp-gris-picasso",
        "dir": "in",
        "label": "Absorbed Cubism in Paris (1911–12)",
        "note": "During his 1911–12 stay in Paris, Stella met the Cubists and Futurists, applying their fractured planes and intersecting force lines to New York's Brooklyn Bridge."
      },
      {
        "targetId": "mp-duchamp-fountain-1917",
        "dir": "in",
        "label": "Arensberg avant-garde circle",
        "note": "In 1915–20 New York, Stella moved closely with Marcel Duchamp in the Arensberg circle, embracing industrial modernity as a radical new subject."
      },
      {
        "targetId": "mp-demuth-figure-5",
        "dir": "out",
        "label": "New York Machine-Age modernism",
        "note": "Fellow pioneers of New York's 1920s avant-garde, Stella and Demuth both translated European Cubism and Futurism into hard-edged nocturnal icons of the American city."
      }
    ]
  },
  {
    "id": "mp-klee-senecio",
    "localPath": "./assets/masterpieces/klee-senecio.jpg",
    "imageAspect": 0.9173,
    "title": "Senecio (Head of a Man)",
    "artist": "Paul Klee",
    "date": "1922",
    "medium": "Oil on gauze mounted on panel",
    "widthCm": 37.4,
    "heightCm": 40.3,
    "collection": "Kunstmuseum Basel",
    "license": "Public Domain",
    "frameStyle": "float-maple",
    "isFlagship": false,
    "description": "Painted during Klee's early years teaching at the Bauhaus in Weimar. A circular head breaks into warm ochre, pink, and terracotta geometric rectangles, balancing playful portraiture with pure colour theory.",
    "connections": [
      {
        "targetId": "mp-starry-night",
        "dir": "in",
        "label": "Munich encounter with Van Gogh",
        "note": "Seeing Van Gogh in Munich in 1908 showed Klee how personal line and heightened colour could bypass literal likeness to evoke inner character."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "Munich Secession epiphany (1909)",
        "note": "Seeing Cézanne at the 1909 Munich Secession transformed Klee, who called him 'a teacher par excellence' for building form out of modulated colour planes."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "in",
        "label": "Matisse's colour & pattern",
        "note": "Alongside Cézanne and Delaunay, Matisse's pure colour planes helped inspire Klee's playful balance of warm ochre, orange, and pink rectangles in Senecio."
      },
      {
        "targetId": "mp-gris-picasso",
        "dir": "in",
        "label": "Cubist facets seen in Paris (1912)",
        "note": "Following his 1912 trip to Paris, Klee absorbed Cubism's fractured geometric planes and softened them into the playful mask-like grid of Senecio."
      },
      {
        "targetId": "mp-composition-8",
        "dir": "out",
        "label": "Bauhaus colleagues in Weimar",
        "note": "Paul Klee and Wassily Kandinsky taught side by side at the Weimar Bauhaus in 1922–23, sharing ideas on geometric colour and form."
      },
      {
        "targetId": "mp-algorithmic-plotter-1968",
        "dir": "out",
        "label": "Hommage à Paul Klee (1965–72)",
        "note": "Both Frieder Nake (Hommage à Paul Klee, 1965) and Vera Molnár (À la recherche de Paul Klee, 1970–72) explicitly translated Klee's geometric proportions into landmark plotter algorithms."
      }
    ],
    "sector": 2,
    "ring": 8
  },
  {
    "id": "mp-el-greco-assumption",
    "localPath": "./assets/masterpieces/el-greco-assumption.jpg",
    "imageAspect": 0.5229,
    "title": "The Assumption of the Virgin",
    "artist": "El Greco (Domenikos Theotokopoulos)",
    "date": "1577–79",
    "medium": "Oil on canvas",
    "widthCm": 211.8,
    "heightCm": 403.2,
    "collection": "Art Institute of Chicago",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "The central painting of El Greco's first major Spanish commission, an altarpiece for the church of Santo Domingo el Antiguo in Toledo.",
    "connections": [
      {
        "targetId": "mp-titian-bacchus",
        "dir": "in",
        "label": "Trained in Venice",
        "note": "Before settling in Toledo, El Greco worked in Venice and absorbed Titian's luminous oil colour."
      },
      {
        "targetId": "mp-ravenna-theodora",
        "dir": "in",
        "label": "Trained as a Cretan icon painter",
        "note": "El Greco began his career painting post-Byzantine icons on Crete, retaining their elongated proportions and otherworldly radiance in Toledo."
      },
      {
        "targetId": "mp-school-of-athens",
        "dir": "in",
        "label": "Roman Renaissance study (1570)",
        "note": "Living in Rome from 1570, El Greco absorbed the heroic scale and architectural staging of Raphael and Michelangelo alongside Venetian colour."
      },
      {
        "targetId": "mp-michelangelo-creation-adam",
        "dir": "in",
        "label": "Sistine drama & twisting anatomy",
        "note": "During his Roman years (1570–76), El Greco absorbed Michelangelo's soaring anatomical drama and elongated torsion, fusing them with Venetian colour in Toledo."
      },
      {
        "targetId": "mp-modigliani-juan-gris",
        "dir": "out",
        "label": "Elongated expressive form",
        "note": "El Greco's stretched, austere verticality anticipated the elongated proportions of early 20th-century modernists like Modigliani."
      },
      {
        "targetId": "mp-las-meninas",
        "dir": "out",
        "label": "Spanish portraiture from Toledo to Madrid",
        "note": "Velázquez's teacher Francisco Pacheco visited El Greco in Toledo in 1611, passing an appreciation for El Greco's expressive, loosely brushed Spanish portraiture to Velázquez."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "Copied by Cézanne (1880s)",
        "note": "In the 1880s Cézanne painted a bold oil copy after a portrait then attributed to El Greco (Lady in a Fur Wrap), helping spark modernists' rediscovery of El Greco."
      }
    ],
    "sector": 3,
    "ring": 3
  },
  {
    "id": "mp-cassatt-childs-bath",
    "localPath": "./assets/masterpieces/cassatt-childs-bath.jpg",
    "imageAspect": 0.6586,
    "title": "The Child's Bath",
    "artist": "Mary Cassatt",
    "date": "1893",
    "medium": "Oil on canvas",
    "widthCm": 67.3,
    "heightCm": 101.3,
    "collection": "Art Institute of Chicago",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "sector": 0,
    "ring": 7,
    "description": "An intimate overhead view of a mother washing her child’s feet. Painted after Cassatt studied the landmark 1890 Paris exhibition of Japanese woodblock prints, its steep vantage and patterned surfaces flatten domestic space into bold modern design.",
    "connections": [
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "1890 Paris Japanese print show",
        "note": "Inspired by the 1890 Paris exhibition of ukiyo-e woodblocks, Cassatt adopted flattened space, tilted perspective, and crisp outlines."
      },
      {
        "targetId": "mp-hiroshige-plum-garden",
        "dir": "in",
        "label": "Edo print patterning",
        "note": "Cassatt’s bold cropped geometry and layered decorative patterns reflect her close study of Japanese woodblock prints."
      },
      {
        "targetId": "mp-las-meninas",
        "dir": "in",
        "label": "Copied Velázquez at the Prado (1872)",
        "note": "During a pivotal 1872–73 stay in Spain, Cassatt studied Velázquez daily at the Prado, freeing her brushwork from rigid academic finish."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "Admired & championed Manet",
        "note": "Cassatt looked to Manet's bold modern directness as a touchstone in Paris and helped introduce his paintings to major American collections."
      },
      {
        "targetId": "mp-impression-sunrise",
        "dir": "in",
        "label": "Paris Impressionist exhibitions",
        "note": "Joining the Impressionists in 1879, Cassatt exhibited alongside Monet and Renoir and helped introduce French Impressionism to museums across America."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "in",
        "label": "Impressionist circle with Renoir",
        "note": "Exhibiting alongside Renoir in the Impressionist shows, Cassatt shared his radiant brushwork while bringing unsentimental intimacy to mother-and-child subjects."
      },
      {
        "targetId": "mp-goya-third-of-may",
        "dir": "in",
        "label": "Prado studies of Goya (1872)",
        "note": "Alongside Velázquez at the Prado in 1872, Cassatt studied Goya's vigorous paint handling and graphic contrast, sharpening her own bold printmaking and portraits."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "in",
        "label": "Printmaking & exhibition partner",
        "note": "Alongside Degas, Pissarro worked closely with Cassatt on experimental printmaking in 1879–80 and remained a lifelong supporter of her work."
      },
      {
        "targetId": "mp-degas-dance-class",
        "dir": "in",
        "label": "Closest mentor & collaborator Degas",
        "note": "Invited into the Impressionists by Degas in 1877, Cassatt shared his devotion to crisp line, steep viewpoints, and intimate everyday gestures in The Child's Bath."
      }
    ]
  },
  {
    "id": "mp-homer-breezing-up",
    "localPath": "./assets/masterpieces/homer-breezing-up.jpg",
    "imageAspect": 1.5927,
    "title": "Breezing Up (A Fair Wind)",
    "artist": "Winslow Homer",
    "date": "1873–76",
    "medium": "Oil on canvas",
    "widthCm": 96.5,
    "heightCm": 61.5,
    "collection": "National Gallery of Art, Washington",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "sector": 0,
    "ring": 6,
    "description": "Three boys and a veteran fisherman heel across choppy Gloucester Harbor in a catboat. Completed for the 1876 American Centennial, its crisp outdoor light and diagonal energy became an emblem of post-Civil War American realism.",
    "connections": [
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "Ukiyo-e diagonals & flat design",
        "note": "Exposed to Japanese prints during his 1866–67 stay in Paris, Homer built Breezing Up around crisp flat silhouettes and surging diagonal wave movement."
      },
      {
        "targetId": "mp-cole-oxbow",
        "dir": "in",
        "label": "Heir to American landscape realism",
        "note": "Building on the native American nature tradition inaugurated by Thomas Cole, Homer traded sweeping Romantic allegory for crisp, immediate coastal light."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "1867 Paris exposure to Manet",
        "note": "Spending 1866–67 in Paris, Homer saw Manet's bold flat light and broad brushwork firsthand, bringing a fresher plein-air clarity back to New England."
      }
    ]
  },
  {
    "id": "mp-cole-oxbow",
    "localPath": "./assets/masterpieces/cole-oxbow.jpg",
    "imageAspect": 1.4784,
    "title": "The Oxbow (View from Mount Holyoke)",
    "artist": "Thomas Cole",
    "date": "1836",
    "medium": "Oil on canvas",
    "widthCm": 193,
    "heightCm": 130.8,
    "collection": "The Metropolitan Museum of Art, New York",
    "frameStyle": "gilt",
    "isFlagship": true,
    "sector": 0,
    "ring": 5,
    "description": "A dramatic thunderstorm sweeps past wild mountain forest on the left while sunlit cultivated fields curve around the Connecticut River below. Cole painted himself at his easel among the rocks, contrasting untamed wilderness with settlement.",
    "connections": [
      {
        "targetId": "mp-fighting-temeraire",
        "dir": "in",
        "label": "Studied Turner in London",
        "note": "During his 1829–31 stay in London, Cole studied Turner’s atmospheric light and tempestuous skies before painting The Oxbow."
      },
      {
        "targetId": "mp-constable-hay-wain",
        "dir": "in",
        "label": "English sky naturalism (1829–31)",
        "note": "Studying British landscape painting in London (1829–31), Cole absorbed Constable's fresh weather observation alongside Turner's Romantic drama."
      },
      {
        "targetId": "mp-homer-breezing-up",
        "dir": "out",
        "label": "American outdoor landscape lineage",
        "note": "Thomas Cole founded the Hudson River School's devotion to the American environment, paving the way for Winslow Homer's direct, sunlit encounters with the Atlantic coast."
      },
      {
        "targetId": "mp-hubble-pillars-1995",
        "dir": "out",
        "label": "American Sublime → cosmic pillars",
        "note": "Art historians have noted how Hubble's towering gas columns echo the dramatic vertical grandeur and illuminated cloudscapes of 19th-century American Sublime landscapes."
      }
    ]
  },
  {
    "id": "mp-tohaku-pine-trees",
    "localPath": "./assets/masterpieces/tohaku-pine-trees.jpg",
    "imageAspect": 2.2654,
    "title": "Pine Trees (Shōrin-zu, left screen)",
    "artist": "Hasegawa Tōhaku",
    "date": "c. 1595",
    "medium": "Ink on paper",
    "widthCm": 356,
    "heightCm": 156.8,
    "collection": "Tokyo National Museum",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "sector": 5,
    "ring": 3,
    "description": "One of a celebrated pair of six-panel folding screens from the Momoyama period. Using nothing but diluted and dry sumi ink on paper, Tōhaku conjures damp coastal mist where pine groves emerge and dissolve into luminous void.",
    "connections": [
      {
        "targetId": "mp-fan-kuan-travelers",
        "dir": "in",
        "label": "Song monochrome ink lineage",
        "note": "Northern Song masters like Fan Kuan shaped the Zen ink-wash (suibokuga) tradition that Tōhaku distilled into mist and void."
      },
      {
        "targetId": "mp-sesshu-winter-landscape",
        "dir": "in",
        "label": "Claimed Sesshū's ink mantle",
        "note": "Calling himself 'Sesshū the Fifth,' Tōhaku carried Sesshū Tōyō's Zen monochrome ink mastery into the misty, monumental six-panel expanse of Pine Trees."
      },
      {
        "targetId": "mp-great-wave",
        "dir": "out",
        "label": "Void, mist & dramatic silhouette",
        "note": "Tōhaku’s ink-wash mastery of negative space and asymmetrical tension echoed centuries later in Edo prints like Hokusai’s Great Wave."
      },
      {
        "targetId": "mp-korin-irises",
        "dir": "out",
        "label": "Momoyama → Edo folding screens",
        "note": "Tōhaku's monumental six-panel folding screens established the bold scale, asymmetrical rhythm, and expressive empty space that Ogata Kōrin fused with gold leaf a century later."
      }
    ]
  },
  {
    "id": "mp-korin-irises",
    "localPath": "./assets/masterpieces/korin-irises.jpg",
    "imageAspect": 2.1705,
    "title": "Irises at Yatsuhashi (Eight Bridges)",
    "artist": "Ogata Kōrin",
    "date": "after 1709",
    "medium": "Ink, colour, and gold leaf on paper",
    "widthCm": 352.4,
    "heightCm": 179.1,
    "collection": "The Metropolitan Museum of Art, New York",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "sector": 5,
    "ring": 4,
    "description": "A Rinpa school masterpiece inspired by a famous episode in the tenth-century Tales of Ise. Rich mineral-pigment irises and an angular wooden plank bridge cut across shimmering squares of gold leaf with no horizon line.",
    "connections": [
      {
        "targetId": "mp-tohaku-pine-trees",
        "dir": "in",
        "label": "Japanese folding-screen tradition",
        "note": "Kōrin's six-panel Irises screen builds on the monumental scale and dramatic negative space pioneered in Momoyama screens like Tōhaku's Pine Trees."
      },
      {
        "targetId": "mp-the-kiss",
        "dir": "out",
        "label": "Gold-leaf ornament in Vienna",
        "note": "Rinpa gold-leaf grounds and flattened botanical patterning echoed in Gustav Klimt’s Golden Period and the Vienna Secession."
      },
      {
        "targetId": "mp-water-lilies",
        "dir": "out",
        "label": "Monet’s Giverny garden",
        "note": "Kōrin’s horizonless floral rhythm and Japanese bridge motif resonated with Monet’s water-lily paintings and his Giverny bridge."
      },
      {
        "targetId": "mp-great-wave",
        "dir": "out",
        "label": "Rinpa bold stylization in Edo",
        "note": "Kōrin's flattened mineral pigments and stylized wave patterns circulated widely through Edo woodblock pattern books (Kōrin Gafu), shaping later ukiyo-e graphic boldness."
      }
    ]
  },
  {
    "id": "mp-safavid-shahnama",
    "localPath": "./assets/masterpieces/safavid-shahnama.jpg",
    "imageAspect": 0.6657,
    "title": "Firdausi's Parable of the Ship of Shi'ism (Shahnama of Shah Tahmasp)",
    "artist": "Attributed to Mirza 'Ali",
    "date": "c. 1530–35",
    "medium": "Ink, opaque watercolour, gold, and silver on paper",
    "widthCm": 31.8,
    "heightCm": 47,
    "collection": "The Metropolitan Museum of Art, New York",
    "frameStyle": "gilt",
    "isFlagship": true,
    "sector": 4,
    "ring": 3,
    "description": "Folio 18v from the royal Safavid Book of Kings commissioned by Shah Tahmasp in Tabriz. Vivid mineral pigments, jewel-like gold leaf, and a crimson sail breaking into the gold-flecked margin embody the height of Persian court illumination.",
    "connections": [
      {
        "targetId": "mp-fan-kuan-travelers",
        "dir": "in",
        "label": "Silk Road Chinese landscape motifs",
        "note": "Safavid Tabriz illumination inherited high-horizon mountains and curling cloud bands first absorbed from Chinese painting during the Ilkhanid era."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "Studied by Matisse (1910)",
        "note": "Matisse visited the 1910 Munich Islamic Art exhibition and credited Persian miniatures with revealing how pure colour creates flat, luminous space."
      },
      {
        "targetId": "mp-mughal-forktail",
        "dir": "out",
        "label": "Tabriz masters found Mughal atelier",
        "note": "Exiled in Persia in the 1540s, Emperor Humayun recruited Mir Sayyid Ali and Abd al-Samad from Shah Tahmasp's workshop to found the imperial Mughal studio in 1555."
      }
    ]
  },
  {
    "id": "mp-mughal-forktail",
    "localPath": "./assets/masterpieces/mughal-forktail.jpg",
    "imageAspect": 1.4737,
    "title": "Spotted Forktail (Folio from the Shah Jahan Album)",
    "artist": "Abu'l Hasan (attributed)",
    "date": "c. 1610–15",
    "medium": "Ink, opaque watercolour, and gold on paper",
    "widthCm": 38.9,
    "heightCm": 26,
    "collection": "The Metropolitan Museum of Art, New York",
    "frameStyle": "gilt",
    "isFlagship": true,
    "sector": 4,
    "ring": 4,
    "description": "Painted at the Mughal imperial atelier of Emperor Jahangir and mounted in Shah Jahan’s royal album. Microscopic brushwork renders every feather of the Himalayan bird with scientific precision inside a finely illuminated gold floral border.",
    "connections": [
      {
        "targetId": "mp-safavid-shahnama",
        "dir": "in",
        "label": "Founded by Safavid Tabriz masters",
        "note": "The Mughal imperial atelier was established by Safavid masters recruited from Shah Tahmasp's Shahnama workshop, fusing Persian refinement with Indian naturalism."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "out",
        "label": "Copied by Rembrandt",
        "note": "In 1650s Amsterdam, Rembrandt owned and drew about twenty-five copies of Mughal miniatures, admiring their delicate line and quiet dignity."
      }
    ]
  },
  {
    "id": "mp-malevich-suprematist",
    "localPath": "./assets/masterpieces/malevich-suprematist.jpg",
    "imageAspect": 0.83,
    "title": "Suprematist Composition: Airplane Flying",
    "artist": "Kazimir Malevich",
    "date": "1915",
    "medium": "Oil on canvas",
    "widthCm": 48.3,
    "heightCm": 58.1,
    "collection": "The Museum of Modern Art, New York",
    "frameStyle": "float-maple",
    "isFlagship": true,
    "sector": 2,
    "ring": 8,
    "description": "Shown at the landmark 0.10 Last Futurist Exhibition in Petrograd in December 1915. Tilted bars and rectangles of black, ochre, crimson, and cobalt float in weightless white space, launching pure geometric abstraction.",
    "connections": [
      {
        "targetId": "mp-gris-picasso",
        "dir": "in",
        "label": "Beyond Cubist facets",
        "note": "Malevich absorbed Parisian Cubism in 1913–14 before stripping away every trace of depicted objects to invent Suprematism in 1915."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "Cézanne's structural geometry",
        "note": "In his pedagogical charts of modern art, Malevich traced the path to Suprematism directly from Cézanne's geometric reduction of nature into faceted planes."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "in",
        "label": "Shchukin's Matisses in Moscow",
        "note": "In Moscow, Malevich studied Matisse's fearless flat hues in Sergei Shchukin's gallery, absorbing their chromatic intensity before stripping painting to pure geometry."
      },
      {
        "targetId": "mp-hilma-ten-largest-5",
        "dir": "in",
        "label": "Parallel pioneer of pure geometry",
        "note": "Operating within the same early-20th-century spiritual avant-garde as Hilma af Klint, Malevich purged illusionism to float stark geometric forms in open space."
      },
      {
        "targetId": "mp-composition-8",
        "dir": "out",
        "label": "Russian avant-garde → Bauhaus",
        "note": "Kandinsky and Malevich served together in Moscow's revolutionary art institutions and INKhUK (1919–21); Suprematism's floating geometry helped steer Kandinsky toward crisp Bauhaus forms."
      },
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "out",
        "label": "Parallel geometric purism",
        "note": "Pioneering pure non-objective geometry independently in Petrograd and Holland—then linked through De Stijl and Constructivist exchanges in the 1920s—both pared art down to planes on white."
      },
      {
        "targetId": "mp-algorithmic-plotter-1968",
        "dir": "out",
        "label": "Suprematist squares → early code",
        "note": "Malevich's weightless floating squares and bars established a geometric vocabulary directly echoed by Vera Molnár and 1960s computer-plotter pioneers permuting grids of squares."
      }
    ]
  },
  {
    "id": "mp-sulawesi-warty-pig",
    "localPath": "./assets/masterpieces/sulawesi-warty-pig.jpg",
    "imageAspect": 2.3385,
    "title": "Leang Tedongnge Warty Pig",
    "artist": "Paleolithic Artist (Sulawesi)",
    "date": "c. 45,500 BCE",
    "medium": "Red ochre pigment on limestone cave wall (photograph)",
    "widthCm": 136,
    "heightCm": 54,
    "collection": "Maros–Pangkep Karst, Sulawesi, Indonesia",
    "credit": "Photo & DStretch enhancement: A. A. Oktaviana (ARKENAS / Griffith University), resized",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "sector": 5,
    "ring": 0,
    "description": "Dated by uranium-series analysis of calcite deposits to at least 45,500 years ago, this Sulawesi warty pig flanked by two stencilled human hands is among the oldest known figurative paintings on Earth."
  },
  {
    "id": "mp-lascaux-megaloceros",
    "localPath": "./assets/masterpieces/lascaux-megaloceros.jpg",
    "imageAspect": 1.0182,
    "title": "Giant Deer (Megaloceros), Lascaux Cave",
    "artist": "Paleolithic Artist (Lascaux)",
    "date": "c. 17,000 BCE",
    "medium": "Mineral pigments (iron oxide & charcoal) on cave limestone (photograph)",
    "widthCm": 165,
    "heightCm": 160,
    "collection": "Lascaux Cave, Dordogne, France",
    "credit": "Photo: HTO (Wikimedia Commons)",
    "license": "Public Domain",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "sector": 1,
    "ring": 0,
    "description": "Painted by Upper Paleolithic artists deep inside the limestone galleries of Lascaux using earth ochres and manganese black, capturing the vitality of Ice Age fauna with swift contour and shaded volume.",
    "connections": [
      {
        "targetId": "mp-altamira-bison",
        "dir": "out",
        "label": "Franco-Cantabrian cave tradition",
        "note": "Lascaux and Altamira belong to the same Upper Paleolithic Franco-Cantabrian culture of polychrome ochre-and-charcoal animal painting across the Pyrenees."
      }
    ]
  },
  {
    "id": "mp-altamira-bison",
    "localPath": "./assets/masterpieces/altamira-bison.jpg",
    "imageAspect": 1.3333,
    "title": "Bison of Altamira",
    "artist": "Paleolithic Artist (Altamira)",
    "date": "c. 16,000 BCE",
    "medium": "Charcoal and red ochre on cave ceiling (photograph)",
    "widthCm": 195,
    "heightCm": 145,
    "collection": "Cave of Altamira, Cantabria, Spain",
    "credit": "Photo: HTO (Wikimedia Commons)",
    "license": "Public Domain",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "sector": 3,
    "ring": 0,
    "description": "Upper Paleolithic artists used the natural rock bosses of Altamira's ceiling to give three-dimensional bulk to curled bison painted in charcoal outline and glowing iron-oxide ochre.",
    "connections": [
      {
        "targetId": "mp-lascaux-megaloceros",
        "dir": "in",
        "label": "Franco-Cantabrian cave tradition",
        "note": "Altamira shares its Upper Paleolithic polychrome mineral-pigment tradition and sculptural animal naturalism with Lascaux in southwestern France."
      }
    ]
  },
  {
    "id": "mp-cueva-manos",
    "localPath": "./assets/masterpieces/cueva-manos.jpg",
    "imageAspect": 1.3333,
    "title": "Cueva de las Manos (Cave of the Hands)",
    "artist": "Hunter-Gatherer Communities of Patagonia",
    "date": "c. 7,300 BCE",
    "medium": "Sprayed mineral pigments on canyon rock face (photograph)",
    "widthCm": 220,
    "heightCm": 165,
    "collection": "Río Pinturas Canyon, Santa Cruz, Argentina",
    "credit": "Photo: Mariano Cecowski (Wikimedia Commons)",
    "license": "Public Domain",
    "frameStyle": "dark-wood",
    "isFlagship": false,
    "sector": 0,
    "ring": 0,
    "description": "Hundreds of overlapping human hand stencils blown through bone pipes in iron-oxide red, white kaolin, and black manganese—an enduring chorus of human presence across millennia."
  },
  {
    "id": "mp-nebamun-marshes",
    "localPath": "./assets/masterpieces/nebamun-marshes.jpg",
    "imageAspect": 1.1745,
    "title": "Nebamun Hunting in the Marshes",
    "artist": "Egyptian Tomb Painter (Thebes)",
    "date": "c. 1350 BCE",
    "medium": "Pigment on dry mud plaster",
    "widthCm": 98,
    "heightCm": 83,
    "collection": "The British Museum, London",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "sector": 4,
    "ring": 1,
    "description": "From the tomb-chapel of the scribe Nebamun at Thebes. Standing in a papyrus skiff with his family and a tawny marsh cat, Nebamun is shown in canonical profile-and-frontal clarity surrounded by lively birds and fish.",
    "connections": [
      {
        "targetId": "mp-fayum-eutyches",
        "dir": "out",
        "label": "Egyptian funerary continuity",
        "note": "New Kingdom tomb-painting and mummification customs endured into Roman Egypt, where Fayum portraits were bound directly over mummies."
      },
      {
        "targetId": "mp-gauguin-day-of-the-god",
        "dir": "out",
        "label": "Studied by Gauguin (1892)",
        "note": "Paul Gauguin drew directly on a banquet fresco from Nebamun's tomb-chapel at the British Museum to compose his frieze-like Tahitian painting Ta Matete (1892)."
      }
    ]
  },
  {
    "id": "mp-fayum-eutyches",
    "localPath": "./assets/masterpieces/fayum-eutyches.jpg",
    "imageAspect": 0.4664,
    "title": "Mummy Portrait of the Boy Eutyches",
    "artist": "Romano-Egyptian Painter (Fayum)",
    "date": "c. 100–150 CE",
    "medium": "Encaustic (pigmented beeswax) on wood panel",
    "widthCm": 19,
    "heightCm": 38,
    "collection": "The Metropolitan Museum of Art, New York",
    "frameStyle": "dark-wood",
    "isFlagship": false,
    "sector": 4,
    "ring": 1,
    "description": "Painted in luminous molten beeswax (encaustic) on thin wood to be bound over a mummy in Roman Egypt. Its direct, wide-eyed gaze bridges Greco-Roman naturalism and early Byzantine icons.",
    "connections": [
      {
        "targetId": "mp-nebamun-marshes",
        "dir": "in",
        "label": "Pharaonic funerary roots",
        "note": "Fayum mummy portraits fused classical likeness with ancient Egyptian burial practices descending from New Kingdom tombs like Nebamun's."
      },
      {
        "targetId": "mp-boscoreale-fresco",
        "dir": "in",
        "label": "Imperial Roman naturalism",
        "note": "Fayum encaustic portraits preserve the Greco-Roman painterly modeling and lifelike shading also seen in first-century Campanian villas like Boscoreale."
      },
      {
        "targetId": "mp-ravenna-theodora",
        "dir": "out",
        "label": "Encaustic portraits → Byzantine gaze",
        "note": "The large, luminous frontal eyes of Romano-Egyptian Fayum panels directly shaped early Christian icons and Byzantine mosaic portraiture."
      }
    ]
  },
  {
    "id": "mp-boscoreale-fresco",
    "localPath": "./assets/masterpieces/boscoreale-fresco.jpg",
    "imageAspect": 2.0984,
    "title": "Cubiculum (Bedroom) from the Villa of P. Fannius Synistor, Boscoreale",
    "artist": "Roman Wall Painter (Campania)",
    "date": "c. 50–40 BCE",
    "medium": "Buon fresco (pigment on wet lime plaster)",
    "widthCm": 270,
    "heightCm": 129,
    "collection": "The Metropolitan Museum of Art, New York",
    "credit": "The Metropolitan Museum of Art (Open Access)",
    "license": "CC0 1.0 (Public Domain)",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "frameStyle": "gilt",
    "isFlagship": false,
    "sector": 3,
    "ring": 1,
    "description": "Preserved by the 79 CE eruption of Mount Vesuvius, this Second Style Roman fresco opens the bedroom wall onto illusionistic shrines, colonnades, and sunlit townscapes framed by cinnabar-red pillars.",
    "connections": [
      {
        "targetId": "mp-school-of-athens",
        "dir": "out",
        "label": "Roman fresco & Renaissance revival",
        "note": "Rediscovered Roman wall paintings and classical architecture inspired High Renaissance painters like Raphael in their vaulted Vatican frescoes."
      },
      {
        "targetId": "mp-fayum-eutyches",
        "dir": "out",
        "label": "Greco-Roman painting across the empire",
        "note": "The illusionistic light, shading, and pigment craft of Roman Campania belonged to the same Imperial painting culture as Roman Egypt's Fayum panels."
      }
    ]
  },
  {
    "id": "mp-gu-kaizhi-admonitions",
    "localPath": "./assets/masterpieces/gu-kaizhi-admonitions.jpg",
    "imageAspect": 1.5351,
    "title": "Admonitions of the Court Instructress (detail)",
    "artist": "After Gu Kaizhi",
    "date": "c. 400–600 CE",
    "medium": "Ink and colour on silk handscroll",
    "widthCm": 115,
    "heightCm": 75,
    "collection": "The British Museum, London",
    "frameStyle": "warm-oak",
    "isFlagship": false,
    "sector": 5,
    "ring": 1,
    "description": "An early Tang/Six Dynasties silk scroll preserving the gossamer 'spring-silkworm' brushwork of the Eastern Jin master Gu Kaizhi, where fluid ink contours express poise and inner character.",
    "connections": [
      {
        "targetId": "mp-fan-kuan-travelers",
        "dir": "out",
        "label": "Canon of Chinese brushwork",
        "note": "Revered as a founder of Chinese painting, Gu Kaizhi's treatises and expressive ink-on-silk line laid the theoretical groundwork inherited by Northern Song masters."
      }
    ]
  },
  {
    "id": "mp-ravenna-theodora",
    "localPath": "./assets/masterpieces/ravenna-theodora.jpg",
    "imageAspect": 1.6888,
    "title": "Empress Theodora and Her Retinue",
    "artist": "Byzantine Mosaicists of Ravenna",
    "date": "c. 547 CE",
    "medium": "Glass, mother-of-pearl, and gold-leaf tesserae mosaic",
    "widthCm": 365,
    "heightCm": 216,
    "collection": "Basilica of San Vitale, Ravenna",
    "credit": "Photo: Petar Milošević, resized",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "frameStyle": "gilt",
    "isFlagship": true,
    "sector": 3,
    "ring": 2,
    "description": "Set into the apse of San Vitale in shimmering gold and jewel-toned glass tesserae. Weightless frontal figures dissolve into radiant patterned robes against a timeless golden ground.",
    "connections": [
      {
        "targetId": "mp-fayum-eutyches",
        "dir": "in",
        "label": "From Fayum to Byzantium",
        "note": "Byzantine mosaic portraiture inherited the intense frontal gaze and timeless presence of Romano-Egyptian panel portraits."
      },
      {
        "targetId": "mp-the-kiss",
        "dir": "out",
        "label": "Klimt's 1903 Ravenna visits",
        "note": "Gustav Klimt traveled twice to Ravenna in 1903, marveling at San Vitale's shimmering gold mosaics and channeling them directly into his Golden Period."
      },
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "out",
        "label": "Giotto's break from Byzantium",
        "note": "Cennino Cennini famously wrote that Giotto 'translated painting from Greek [Byzantine] into Latin,' trading flat gold grounds for human gravity and blue sky."
      },
      {
        "targetId": "mp-el-greco-assumption",
        "dir": "out",
        "label": "Byzantine icon heritage",
        "note": "Born on Venetian-ruled Crete, El Greco trained as a post-Byzantine icon painter before reaching Italy and Spain, carrying Byzantine spirituality into Mannerism."
      }
    ]
  },
  {
    "id": "mp-fan-kuan-travelers",
    "localPath": "./assets/masterpieces/fan-kuan-travelers.jpg",
    "imageAspect": 0.4986,
    "title": "Travelers among Mountains and Streams",
    "artist": "Fan Kuan",
    "date": "c. 1000 CE",
    "medium": "Ink and light colour on silk hanging scroll",
    "widthCm": 103.3,
    "heightCm": 206.3,
    "collection": "National Palace Museum, Taipei",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "sector": 5,
    "ring": 2,
    "description": "A monument of Northern Song landscape painting. Towering raindrop-textured granite cliffs dwarf a tiny mule train below, uniting disciplined ink brushwork with cosmological stillness.",
    "connections": [
      {
        "targetId": "mp-gu-kaizhi-admonitions",
        "dir": "in",
        "label": "Rooted in Six Dynasties brush theory",
        "note": "Fan Kuan's monumental ink-on-silk landscape built on centuries of Chinese brush discipline and aesthetic theory traced back to Gu Kaizhi."
      },
      {
        "targetId": "mp-tohaku-pine-trees",
        "dir": "out",
        "label": "Song ink → Japanese suibokuga",
        "note": "Song Dynasty monochrome ink landscapes crossed to Japan via Zen monasteries, laying the foundation for Hasegawa Tōhaku's atmospheric pine screens."
      },
      {
        "targetId": "mp-safavid-shahnama",
        "dir": "out",
        "label": "Chinese landscapes via the Silk Road",
        "note": "Under Mongol Ilkhanid rule in Tabriz, Chinese landscape scrolls introduced craggy mountains, elevated viewpoints, and curling clouds into Persian painting."
      },
      {
        "targetId": "mp-sesshu-winter-landscape",
        "dir": "out",
        "label": "Song ink travels to Japan",
        "note": "Sesshū Tōyō voyaged to Ming China in 1467–69 to absorb the Chinese Song ink-landscape tradition descending from Northern Song masters like Fan Kuan."
      }
    ]
  },
  {
    "id": "mp-giotto-lamentation",
    "localPath": "./assets/masterpieces/giotto-lamentation.jpg",
    "imageAspect": 1.0811,
    "title": "Lamentation (The Mourning of Christ)",
    "artist": "Giotto di Bondone",
    "date": "c. 1305",
    "medium": "Fresco on plaster",
    "widthCm": 200,
    "heightCm": 185,
    "collection": "Scrovegni Chapel, Padua",
    "frameStyle": "gilt",
    "isFlagship": true,
    "sector": 3,
    "ring": 2,
    "description": "Painted in the Scrovegni Chapel in Padua. Giotto broke with flat medieval gold grounds, giving his mourning figures solid sculptural weight, real gravity, and raw human grief beneath an ultramarine sky.",
    "connections": [
      {
        "targetId": "mp-ravenna-theodora",
        "dir": "in",
        "label": "Departing from Byzantine gold",
        "note": "In the Scrovegni Chapel, Giotto broke away from the flattened, gold-ground Italo-Byzantine style epitomised at Ravenna toward grounded human drama."
      },
      {
        "targetId": "mp-school-of-athens",
        "dir": "out",
        "label": "Fountainhead of the Renaissance",
        "note": "Giotto's three-dimensional human weight and stage-like spatial depth launched the two-century Florentine arc culminating in Leonardo and Raphael."
      },
      {
        "targetId": "mp-mona-lisa",
        "dir": "out",
        "label": "Naturalism & sculptural form",
        "note": "Leonardo praised Giotto for turning directly back to nature rather than repeating flat medieval formulas."
      },
      {
        "targetId": "mp-limbourg-october",
        "dir": "out",
        "label": "Trecento space travels north",
        "note": "In Les Très Riches Heures, the Limbourg Brothers adapted architectural staging and compositions directly from Giotto's Florentine school, including Taddeo Gaddi."
      },
      {
        "targetId": "mp-birth-of-venus",
        "dir": "out",
        "label": "Florentine Renaissance foundation",
        "note": "Giotto's sculptural poise and narrative clarity established the Florentine painting tradition that flowered in Botticelli's Medici-era mythologies."
      },
      {
        "targetId": "mp-masaccio-tribute-money",
        "dir": "out",
        "label": "Revived by Masaccio (c. 1425)",
        "note": "A century after Giotto's Scrovegni Chapel, young Masaccio revived Giotto's monumental human gravity and sculptural drapery in Florence's Brancacci Chapel."
      },
      {
        "targetId": "mp-michelangelo-creation-adam",
        "dir": "out",
        "label": "Sketched by young Michelangelo",
        "note": "As a youth in Florence, Michelangelo made pen studies after Giotto's Santa Croce frescoes, admiring their solid sculptural mass and austere drapery."
      },
      {
        "targetId": "mp-rivera-history-mexico",
        "dir": "out",
        "label": "Rivera's 1920–21 Italian fresco study",
        "note": "Before returning to Mexico to launch the Mural Movement, Diego Rivera spent 1920–21 traveling across Italy sketching Giotto's fresco cycles in Padua and Florence."
      }
    ]
  },
  {
    "id": "mp-limbourg-october",
    "localPath": "./assets/masterpieces/limbourg-october.jpg",
    "imageAspect": 0.6,
    "title": "October (from Les Très Riches Heures du duc de Berry)",
    "artist": "Limbourg Brothers (Herman, Paul & Jean)",
    "date": "1412–16",
    "medium": "Tempera, ink, and gold leaf on vellum",
    "widthCm": 21,
    "heightCm": 29,
    "collection": "Musée Condé, Chantilly",
    "frameStyle": "gilt",
    "isFlagship": false,
    "sector": 1,
    "ring": 2,
    "description": "One of the calendar pages painted for Jean, Duc de Berry, showing peasants sowing winter grain before the medieval Louvre in Paris—with remarkably observed cast shadows across the riverbank.",
    "connections": [
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "in",
        "label": "Adapted Italian Trecento models",
        "note": "The Limbourg Brothers absorbed Italian Trecento spatial staging from Giotto's Florentine followers and fused it with Franco-Flemish miniature detail."
      },
      {
        "targetId": "mp-arnolfini-portrait",
        "dir": "out",
        "label": "Manuscript precision → oil realism",
        "note": "The Limbourg Brothers' jewel-like Franco-Flemish naturalism and cast shadows paved the way directly for Jan van Eyck's oil-on-panel breakthroughs."
      }
    ]
  },
  {
    "id": "mp-apollo-earthrise-1968",
    "localPath": "./assets/masterpieces/apollo-earthrise-1968.jpg",
    "imageAspect": 0.9979,
    "title": "Earthrise (Apollo 8, AS08-14-2383)",
    "artist": "William Anders (NASA Apollo 8)",
    "date": "December 24, 1968",
    "medium": "70 mm colour photograph (Hasselblad 500EL)",
    "widthCm": 100,
    "heightCm": 100,
    "collection": "NASA Public Domain Archive",
    "credit": "Credit: NASA (Apollo 8 / William Anders)",
    "license": "Public Domain (US Government Work)",
    "licenseUrl": "https://www.nasa.gov/nasa-brand-center/images-and-media/",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "sector": 0,
    "ring": 9,
    "description": "Photographed from lunar orbit on Christmas Eve 1968. Seeing a fragile blue-and-white Earth rising above the barren grey Moon became one of the defining visual shocks of the 20th century.",
    "connections": [
      {
        "targetId": "mp-wanderer-fog",
        "dir": "in",
        "label": "The Sublime goes orbital",
        "note": "Like Caspar David Friedrich's lone figure gazing over an endless sea of mist, Earthrise recast humanity's scale before the cosmos."
      },
      {
        "targetId": "mp-jwst-cosmic-cliffs-2022",
        "dir": "out",
        "label": "From lunar orbit to deep space",
        "note": "Apollo 8's orbital perspective opened a visual tradition of space imaging continuing into the James Webb Space Telescope."
      },
      {
        "targetId": "mp-hubble-pillars-1995",
        "dir": "out",
        "label": "From lunar orbit to deep space",
        "note": "Apollo 8's handheld photograph from lunar orbit inaugurated NASA's public tradition of transformative space imagery, carried deeper into the cosmos by Hubble."
      }
    ]
  },
  {
    "id": "mp-algorithmic-plotter-1968",
    "localPath": "./assets/masterpieces/algorithmic-plotter-1968.jpg",
    "imageAspect": 1,
    "title": "Stochastic Grid Study (Homage to 1968 Plotter Art)",
    "artist": "Procedural Algorithmic Study (after Molnár & Nake)",
    "date": "1968 (procedural study)",
    "medium": "Algorithmic vector plotter study on archival paper",
    "widthCm": 80,
    "heightCm": 80,
    "collection": "The Infinite Gallery — Algorithmic Collection",
    "license": "Original procedural study (CC0 1.0)",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "frameStyle": "float-maple",
    "isFlagship": false,
    "sector": 2,
    "ring": 9,
    "description": "A procedural study honoring late-1960s pioneers such as Vera Molnár and Frieder Nake, who introduced controlled randomness into strict geometric grids using early mainframe computers and pen plotters.",
    "connections": [
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "in",
        "label": "De Stijl grids → early code",
        "note": "Early computer-art pioneers explicitly translated Mondrian's geometric discipline into mathematical rules and plotter algorithms."
      },
      {
        "targetId": "mp-composition-8",
        "dir": "in",
        "label": "Bauhaus geometry → computation",
        "note": "Kandinsky's Bauhaus studies of point, line, and plane directly informed the grammar of 1960s algorithmic art."
      },
      {
        "targetId": "mp-durer-self-portrait",
        "dir": "in",
        "label": "Molnár's Hommage à Dürer",
        "note": "Vera Molnár linked her computer-plotter rules directly back to Renaissance mathematical art, creating an entire Hommage à Dürer series from geometric permutations."
      },
      {
        "targetId": "mp-malevich-suprematist",
        "dir": "in",
        "label": "Suprematist geometry in code",
        "note": "Early algorithmic artists like Vera Molnár built on Malevich's radical reduction of painting to pure squares, using computer rules to vary their positions and tilts."
      },
      {
        "targetId": "mp-klee-senecio",
        "dir": "in",
        "label": "Nake & Molnár's Klee algorithms",
        "note": "Frieder Nake's 1965 Hommage à Paul Klee and Vera Molnár's 1970s Klee series directly translated Paul Klee's Bauhaus grid proportions into early computer code."
      },
      {
        "targetId": "mp-duchamp-fountain-1917",
        "dir": "in",
        "label": "Conceptual rules & chance systems",
        "note": "By declaring that an artist's chosen rule or concept—not handcraft—makes the work, Duchamp's Dada readymades and chance experiments anticipated 1968 algorithmic plotter art."
      },
      {
        "targetId": "mp-generative-harmonic-2026",
        "dir": "out",
        "label": "Plotter rules → 2026 generative fields",
        "note": "1960s stochastic plotter code evolved into today's real-time flow-field and shader-based generative art."
      }
    ]
  },
  {
    "id": "mp-hubble-pillars-1995",
    "localPath": "./assets/masterpieces/hubble-pillars-1995.jpg",
    "imageAspect": 1.0145,
    "title": "Pillars of Creation (Eagle Nebula, M16)",
    "artist": "Jeff Hester & Paul Scowen (NASA / ESA Hubble)",
    "date": "1995",
    "medium": "Composite narrow-band orbital telescope photograph",
    "widthCm": 120,
    "heightCm": 118,
    "collection": "NASA / Space Telescope Science Institute",
    "credit": "Credit: NASA, ESA, STScI, J. Hester and P. Scowen (Arizona State University)",
    "license": "Public Domain (NASA) / CC BY 4.0 (ESA)",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "frameStyle": "modern-black",
    "isFlagship": false,
    "sector": 0,
    "ring": 10,
    "description": "Towering columns of interstellar gas and dust 6,500 light-years away, mapped into luminous false-colour hues that brought Romantic landscape drama into the digital era.",
    "connections": [
      {
        "targetId": "mp-fighting-temeraire",
        "dir": "in",
        "label": "Echoes of Turner's luminous Sublime",
        "note": "Hubble's colour-mapped pillars of interstellar gas revive the dramatic golden-and-cobalt light of 19th-century Romantic skies pioneered by Turner."
      },
      {
        "targetId": "mp-cole-oxbow",
        "dir": "in",
        "label": "American Sublime at cosmic scale",
        "note": "The towering, sunlit silhouette of the Eagle Nebula pillars consciously evokes the monumental Romantic drama of 19th-century American wilderness painting."
      },
      {
        "targetId": "mp-apollo-earthrise-1968",
        "dir": "in",
        "label": "NASA's cosmic lens lineage",
        "note": "Following the visual shock of Apollo 8's Earthrise, Hubble turned orbital cameras outward to reveal star-forming nebulae 6,500 light-years away."
      },
      {
        "targetId": "mp-jwst-cosmic-cliffs-2022",
        "dir": "out",
        "label": "Hubble → James Webb",
        "note": "Hubble's iconic 1995 colour-mapped nebulae established the visual vocabulary later expanded in infrared by the James Webb Space Telescope."
      }
    ]
  },
  {
    "id": "mp-jwst-cosmic-cliffs-2022",
    "localPath": "./assets/masterpieces/jwst-cosmic-cliffs-2022.jpg",
    "imageAspect": 1.7263,
    "title": "Cosmic Cliffs in the Carina Nebula (NGC 3324)",
    "artist": "NASA, ESA, CSA & STScI (James Webb Space Telescope)",
    "date": "2022",
    "medium": "Near-infrared composite digital image",
    "widthCm": 190,
    "heightCm": 110,
    "collection": "NASA / ESA / CSA Public Domain Archive",
    "credit": "Credit: NASA, ESA, CSA, and STScI",
    "license": "Public Domain (NASA) / CC BY 4.0 (ESA / CSA)",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "sector": 0,
    "ring": 10,
    "description": "Released in July 2022 among the first images from the James Webb Space Telescope. Translating invisible infrared starlight into warm ochre ridges and deep cobalt voids, it revives the Romantic Sublime at cosmic scale.",
    "connections": [
      {
        "targetId": "mp-apollo-earthrise-1968",
        "dir": "in",
        "label": "Orbital lens tradition",
        "note": "Continues the visual shift begun by Apollo 8's Earthrise, turning space instrumentation into contemporary landscape imagery."
      },
      {
        "targetId": "mp-fighting-temeraire",
        "dir": "in",
        "label": "Echoes of the Romantic Sublime",
        "note": "Curators and astronomers alike noted how JWST's luminous glowing ridges echo Turner's and Romanticism's awe-filled skies."
      },
      {
        "targetId": "mp-hubble-pillars-1995",
        "dir": "in",
        "label": "From Hubble's visible light to infrared",
        "note": "JWST expanded the false-colour cosmic-landscape language pioneered by Hubble's 1995 Pillars of Creation into deeper infrared detail."
      },
      {
        "targetId": "mp-wanderer-fog",
        "dir": "in",
        "label": "Friedrich's Sublime in infrared",
        "note": "Translating invisible infrared starlight into glowing ridges and deep abyssal blue, JWST recalls Caspar David Friedrich's quiet awe before vast horizons."
      }
    ]
  },
  {
    "id": "mp-generative-harmonic-2026",
    "localPath": "./assets/masterpieces/generative-harmonic-2026.jpg",
    "imageAspect": 1.4,
    "title": "Harmonic Field No. 26 (Algorithmic Flow Study)",
    "artist": "Procedural Generative Study",
    "date": "2026",
    "medium": "Algorithmic vector-field synthesis (digital pigment print)",
    "widthCm": 140,
    "heightCm": 100,
    "collection": "The Infinite Gallery — 2026 Contemporary Commission",
    "license": "Original procedural study (CC0 1.0)",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "frameStyle": "float-maple",
    "isFlagship": true,
    "sector": 1,
    "ring": 10,
    "description": "A 2026 algorithmic flow-field study woven from 180 coupled trigonometric streamlines—extending a century of geometric abstraction and computer plotter art into contemporary computational aesthetics.",
    "connections": [
      {
        "targetId": "mp-algorithmic-plotter-1968",
        "dir": "in",
        "label": "From 1968 plotters to 2026 code",
        "note": "Builds directly on 1960s algorithmic grid experiments, trading discrete squares for continuous mathematical vector fields."
      },
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "in",
        "label": "Neoplastic order in generative fields",
        "note": "Contemporary procedural synthesis inherits Mondrian's faith that pure mathematical relationships can produce visual harmony without depicting physical objects."
      },
      {
        "targetId": "mp-composition-8",
        "dir": "in",
        "label": "Kandinsky's dynamic line grammar",
        "note": "Weaving 180 coupled mathematical streamlines across a pale field, this 2026 study extends Kandinsky's Bauhaus grammar of dynamic lines and rhythmic tension."
      },
      {
        "targetId": "mp-gorky-golden-brown",
        "dir": "in",
        "label": "Abstract Expressionist flow lineage",
        "note": "Extending the lyrical, calligraphic energy pioneered by Gorky at the birth of Abstract Expressionism, this 2026 procedural field turns organic drift into coupled mathematical curves."
      }
    ]
  },
  {
    "id": "mp-masaccio-tribute-money",
    "localPath": "./assets/masterpieces/masaccio-tribute-money.jpg",
    "imageAspect": 2.2378,
    "title": "The Tribute Money",
    "artist": "Masaccio",
    "date": "c. 1425",
    "medium": "Fresco",
    "widthCm": 598,
    "heightCm": 255,
    "collection": "Brancacci Chapel, Santa Maria del Carmine, Florence",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "Painted in Florence's Brancacci Chapel, Masaccio's fresco tells three episodes from the Gospel of Matthew across one continuous landscape united by single-point linear perspective, atmospheric hills, and consistent directional light.",
    "sector": 3,
    "ring": 3,
    "connections": [
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "in",
        "label": "Heir to Giotto's gravity",
        "note": "Breaking with decorative Gothic elegance, Masaccio looked directly back to Giotto's grounded figures and unified them with Brunelleschi's new linear perspective."
      },
      {
        "targetId": "mp-birth-of-venus",
        "dir": "out",
        "label": "Florentine Quattrocento foundation",
        "note": "Masaccio's Brancacci Chapel frescoes established the Florentine Renaissance vocabulary of grounded figures and atmospheric space inherited by Botticelli's generation."
      },
      {
        "targetId": "mp-mona-lisa",
        "dir": "out",
        "label": "Praised in Leonardo's notebooks",
        "note": "Leonardo da Vinci explicitly praised Masaccio in his notebooks for breaking out of stale imitation and learning directly from nature, light, and atmospheric depth."
      },
      {
        "targetId": "mp-michelangelo-creation-adam",
        "dir": "out",
        "label": "Sketched by teenage Michelangelo",
        "note": "As a teenage apprentice in Florence, Michelangelo spent months drawing after Masaccio's Brancacci Chapel figures—even suffering his famous broken nose in a scuffle there."
      },
      {
        "targetId": "mp-school-of-athens",
        "dir": "out",
        "label": "Studied by Raphael in Florence",
        "note": "During his 1504–08 Florentine years, Raphael studied Masaccio's Brancacci Chapel frescoes closely, echoing their heroic draped figures and clear spatial staging in the Vatican."
      }
    ]
  },
  {
    "id": "mp-sesshu-winter-landscape",
    "localPath": "./assets/masterpieces/sesshu-winter-landscape.jpg",
    "imageAspect": 0.6448,
    "title": "Winter Landscape (from Autumn and Winter Landscapes)",
    "artist": "Sesshū Tōyō",
    "date": "c. 1470s–1490s",
    "medium": "Ink on paper (hanging scroll)",
    "widthCm": 30.2,
    "heightCm": 47.7,
    "collection": "Tokyo National Museum",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "description": "After traveling to Ming China in 1467–69 to study Song ink-landscape painting, Zen monk Sesshū Tōyō forged a jagged, angular Japanese ink style—here slicing a snow-blanketed cliff across the scroll with lightning-bolt brushwork.",
    "sector": 5,
    "ring": 3,
    "connections": [
      {
        "targetId": "mp-fan-kuan-travelers",
        "dir": "in",
        "label": "Trained in Song ink traditions",
        "note": "Sesshū traveled to China (1467–69) to study Chinese monumental ink-landscape painting directly, translating Song cliff structure into bold Zen brushwork in Japan."
      },
      {
        "targetId": "mp-tohaku-pine-trees",
        "dir": "out",
        "label": "Tōhaku: 'Sesshū the Fifth'",
        "note": "Hasegawa Tōhaku revered Sesshū above all Japanese masters—even signing himself 'Sesshū the Fifth'—and expanded Sesshū's expressive monochrome ink onto giant folding screens."
      }
    ]
  },
  {
    "id": "mp-bosch-earthly-delights",
    "localPath": "./assets/masterpieces/bosch-earthly-delights.jpg",
    "imageAspect": 1.7729,
    "title": "The Garden of Earthly Delights",
    "artist": "Hieronymus Bosch",
    "date": "c. 1490–1510",
    "medium": "Oil on oak panels (triptych)",
    "widthCm": 389,
    "heightCm": 220,
    "collection": "Museo Nacional del Prado, Madrid",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Bosch's monumental Netherlandish triptych unfolds from Eden on the left through a teeming paradise of giant fruit, glass spheres, and fantastical creatures in the center to a glowing, nightmarish musical Hell on the right.",
    "sector": 2,
    "ring": 3,
    "connections": [
      {
        "targetId": "mp-arnolfini-portrait",
        "dir": "in",
        "label": "Flemish panel-painting craft",
        "note": "Bosch used the jewel-like layered oil glazing perfected by Jan van Eyck to render his fantastical creatures and glowing landscapes with startling physical plausibility."
      },
      {
        "targetId": "mp-goya-third-of-may",
        "dir": "out",
        "label": "Studied by Goya in Madrid",
        "note": "King Philip II assembled the world's greatest Bosch collection in Spain, where Francisco Goya encountered Bosch's dark satirical fantasies before painting his own visionary nightmares."
      },
      {
        "targetId": "mp-tanguy-belomancy-1927",
        "dir": "out",
        "label": "Claimed by Paris Surrealists",
        "note": "André Breton and the 1920s Surrealists hailed Bosch as a visionary ancestor whose hybrid forms and dreamlike landscapes anticipated Surrealist automatism."
      }
    ]
  },
  {
    "id": "mp-michelangelo-creation-adam",
    "localPath": "./assets/masterpieces/michelangelo-creation-adam.jpg",
    "imageAspect": 2.2031,
    "title": "The Creation of Adam (Sistine Chapel Ceiling)",
    "artist": "Michelangelo",
    "date": "c. 1512",
    "medium": "Fresco",
    "widthCm": 570,
    "heightCm": 280,
    "collection": "Sistine Chapel, Vatican Museums",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "Painted high on the Sistine Chapel vault, Michelangelo concentrates the spark of human life into the tiny electric gap between the outstretched fingertips of God and the newly awakened Adam.",
    "sector": 3,
    "ring": 3,
    "connections": [
      {
        "targetId": "mp-masaccio-tribute-money",
        "dir": "in",
        "label": "Drew in the Brancacci Chapel",
        "note": "Young Michelangelo honed his heroic sculptural anatomy by making direct chalk studies after Masaccio's monumental frescoes in Santa Maria del Carmine."
      },
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "in",
        "label": "Copied Giotto's sculptural drapery",
        "note": "Young Michelangelo copied Giotto's Florentine frescoes in pen and ink, translating their weighty human stillness into the monumental figures of the Sistine Chapel."
      },
      {
        "targetId": "mp-school-of-athens",
        "dir": "out",
        "label": "Transformed Raphael in 1511",
        "note": "When Michelangelo unveiled the first half of the Sistine Chapel ceiling in 1511, Raphael immediately revised The School of Athens—adding the brooding, Michelangelo-like figure of Heraclitus in the foreground."
      },
      {
        "targetId": "mp-titian-bacchus",
        "dir": "out",
        "label": "Heroic anatomy reaches Venice",
        "note": "Through drawings, prints, and Titian's eventual 1545–46 visit to Rome, Michelangelo's powerful contrapposto anatomy helped invigorate Titian's dynamic mythological figures."
      },
      {
        "targetId": "mp-el-greco-assumption",
        "dir": "out",
        "label": "Studied in Rome (1570)",
        "note": "Living in Rome from 1570, El Greco studied Michelangelo's Sistine frescoes intensely—absorbing their twisting figures even while famously remarking Michelangelo 'did not know how to paint' colour."
      },
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "out",
        "label": "Copied by Rubens in Rome",
        "note": "During his 1601–08 stay in Italy, Rubens made masterful red-chalk copies of Michelangelo's Sistine prophets and sibyls, channeling their muscular sweep into Baroque motion."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "out",
        "label": "Delacroix's 1830 Michelangelo essay",
        "note": "The very year he painted Liberty Leading the People, Delacroix published a passionate essay celebrating Michelangelo's tragic grandeur and expressive power."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "Cézanne's Louvre sculpture sketches",
        "note": "Cézanne repeatedly drew after Michelangelo's Slaves at the Louvre, looking to Michelangelo's architectural solidity to anchor his modern compositions."
      }
    ]
  },
  {
    "id": "mp-caravaggio-calling-matthew",
    "localPath": "./assets/masterpieces/caravaggio-calling-matthew.jpg",
    "imageAspect": 0.9734,
    "title": "The Calling of Saint Matthew",
    "artist": "Caravaggio",
    "date": "1599–1600",
    "medium": "Oil on canvas",
    "widthCm": 340,
    "heightCm": 322,
    "collection": "Contarelli Chapel, San Luigi dei Francesi, Rome",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "Caravaggio's first major public commission in Rome revolutionized European painting: dressed in contemporary 1600 street clothes, tax collector Matthew sits in a shadowed tavern as a shaft of raking light follows Christ's pointing hand.",
    "sector": 3,
    "ring": 4,
    "connections": [
      {
        "targetId": "mp-mona-lisa",
        "dir": "in",
        "label": "Lombard chiaroscuro roots",
        "note": "Apprenticed in Milan under Leonardo's long shadow, Caravaggio intensified Renaissance light-and-dark modeling into dramatic shafts of raking studio light."
      },
      {
        "targetId": "mp-titian-bacchus",
        "dir": "in",
        "label": "Venetian-Lombard colour & light",
        "note": "Working directly onto dark grounds without preliminary fresco cartoons, Caravaggio extended northern Italian Venetian-Lombard painterly realism into the Baroque."
      },
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "out",
        "label": "Championed by Rubens in Rome",
        "note": "In Rome Rubens copied Caravaggio's Entombment and persuaded the Duke of Mantua in 1607 to buy Caravaggio's rejected Death of the Virgin, absorbing his dramatic spotlighting."
      },
      {
        "targetId": "mp-las-meninas",
        "dir": "out",
        "label": "Seville tenebrism → Velázquez",
        "note": "As a young painter in Seville, Velázquez absorbed Caravaggio's stark raking light and earthy naturalism through paintings and copies circulating in Spain before maturing in Madrid."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "out",
        "label": "Utrecht Caravaggisti → Rembrandt",
        "note": "Dutch painters returning from Rome to Utrecht brought Caravaggio's theatrical spotlighting straight to Holland, where Rembrandt transformed it into warm psychological chiaroscuro."
      },
      {
        "targetId": "mp-pearl-earring",
        "dir": "out",
        "label": "Utrecht Caravaggism → early Vermeer",
        "note": "Early Vermeer emerged directly from the Utrecht Caravaggist circle—a painting by Caravaggio follower Dirck van Baburen hung in Vermeer's own household and appears in two of his canvases."
      },
      {
        "targetId": "mp-courbet-painters-studio",
        "dir": "out",
        "label": "Unidealized street realism",
        "note": "Courbet drew on Caravaggio's dark studio lighting and refusal to prettify ordinary people, forging 19th-century Realism from Baroque naturalism."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "out",
        "label": "Abrupt light against dark",
        "note": "Manet's stark frontal illumination—eliminating academic half-tones for crisp contrasts of light and dark—echoed Caravaggio's bold visual immediacy."
      }
    ]
  },
  {
    "id": "mp-rubens-fall-of-phaeton",
    "localPath": "./assets/masterpieces/rubens-fall-of-phaeton.jpg",
    "imageAspect": 1.3403,
    "title": "The Fall of Phaeton",
    "artist": "Peter Paul Rubens",
    "date": "c. 1604–05",
    "medium": "Oil on canvas",
    "widthCm": 131.2,
    "heightCm": 98.4,
    "collection": "National Gallery of Art, Washington",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "Painted during Rubens's transformative years in Rome, this explosive diagonal cascade of plunging horses, lightning bolts, and tumbling winged Hours announces the kinetic energy of the High Baroque.",
    "sector": 2,
    "ring": 4,
    "connections": [
      {
        "targetId": "mp-michelangelo-creation-adam",
        "dir": "in",
        "label": "Sistine drawings in Rome (1601–08)",
        "note": "Rubens spent years copying Michelangelo's Sistine ceiling in Rome, grounding the surging tumbling anatomy of The Fall of Phaeton in Michelangelo's heroic forms."
      },
      {
        "targetId": "mp-caravaggio-calling-matthew",
        "dir": "in",
        "label": "Copied & championed Caravaggio",
        "note": "Rubens encountered Caravaggio's revolutionary canvases firsthand in Rome, advising his patron to buy Caravaggio's work and adopting his theatrical contrast of light and dark."
      },
      {
        "targetId": "mp-titian-bacchus",
        "dir": "in",
        "label": "Copied Titian in Italy & Madrid",
        "note": "Rubens revered Titian above all colourists, making dozens of direct copies after Titian's mythologies and carrying Venetian warmth back to northern Europe."
      },
      {
        "targetId": "mp-las-meninas",
        "dir": "out",
        "label": "Shared Madrid studio (1628–29)",
        "note": "During his 1628–29 diplomatic stay in Madrid, Rubens worked alongside young Velázquez in the royal Alcázar, copying the king's Titians and urging Velázquez to visit Italy."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "out",
        "label": "Baroque rival across the border",
        "note": "In 1630s Leiden and Amsterdam, Rembrandt consciously measured himself against Antwerp's Peter Paul Rubens, adapting Rubens's dynamic theatrical staging for Dutch audiences."
      },
      {
        "targetId": "mp-constable-hay-wain",
        "dir": "out",
        "label": "Constable's landscape touchstone",
        "note": "John Constable deeply studied Rubens's Château de Steen in London (displayed at Sir George Beaumont's), crediting Rubens with teaching him how sunlight animates wet countryside."
      },
      {
        "targetId": "mp-fighting-temeraire",
        "dir": "out",
        "label": "Radiant light & swirling motion",
        "note": "Turner admired Rubens's blazing skies and dramatic compositional vortices in London and on his 1817 Belgian tour, rivaling Rubens's golden radiance."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "out",
        "label": "'The Homer of painting'",
        "note": "Delacroix hailed Rubens as 'the Homer of painting,' copying Rubens's Medici cycle at the Louvre to fuel Romanticism's turbulent movement and luminous reds."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "out",
        "label": "Renoir's glowing flesh & warmth",
        "note": "Throughout his career Renoir returned to Rubens at the Louvre, studying his pearlescent glazes and warm reds to bring sunlit vitality to modern French portraits."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "Copied by Cézanne at the Louvre",
        "note": "Cézanne made dozens of drawings after Rubens's canvases in the Louvre, studying how Rubens bound dynamic curves and shifting colour planes into unified structure."
      },
      {
        "targetId": "mp-starry-night",
        "dir": "out",
        "label": "Van Gogh's 1885 Antwerp revelation",
        "note": "Studying Rubens in Antwerp in late 1885, Van Gogh wrote excitedly to Theo about how Rubens juxtaposed pure red, yellow, and blue—sparking Van Gogh's leap into bright colour."
      }
    ]
  },
  {
    "id": "mp-goya-third-of-may",
    "localPath": "./assets/masterpieces/goya-third-of-may.jpg",
    "imageAspect": 1.2969,
    "title": "The Third of May 1808",
    "artist": "Francisco Goya",
    "date": "1814",
    "medium": "Oil on canvas",
    "widthCm": 347,
    "heightCm": 268,
    "collection": "Museo Nacional del Prado, Madrid",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Commemorating Madrid's 1808 uprising against Napoleon's army, Goya stripped war painting of heroic glory, pitting a faceless mechanical firing squad against a lantern-lit civilian throwing his arms wide in defiance.",
    "sector": 3,
    "ring": 5,
    "connections": [
      {
        "targetId": "mp-bosch-earthly-delights",
        "dir": "in",
        "label": "Bosch in the Spanish royal collection",
        "note": "Having access to Philip II's great Bosch triptychs in Madrid and El Escorial, Goya echoed Bosch's unflinching eye for human folly and nocturnal terror."
      },
      {
        "targetId": "mp-las-meninas",
        "dir": "in",
        "label": "Etched after Velázquez (1778)",
        "note": "Goya declared his only teachers were 'Velázquez, Rembrandt, and Nature,' engraving Las Meninas in 1778 and inheriting Velázquez's unsparing psychological eye."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "in",
        "label": "Named Rembrandt his master",
        "note": "Alongside Velázquez, Goya revered Rembrandt's glowing lantern-lit darks and expressive printmaking, heightening them to searing political intensity in The Third of May 1808."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "out",
        "label": "Delacroix copied Goya (1824)",
        "note": "Delacroix owned Goya's Los Caprichos etchings and copied them in 1824, absorbing Goya's fierce modern political urgency and jagged expressive silhouettes."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "out",
        "label": "Manet's 1865 Madrid pilgrimage",
        "note": "Manet traveled to Madrid in 1865 to see Goya and Velázquez firsthand, soon modeling his Execution of Emperor Maximilian directly on The Third of May 1808."
      },
      {
        "targetId": "mp-cassatt-childs-bath",
        "dir": "out",
        "label": "Studied by Cassatt in Spain (1872)",
        "note": "During her 1872–73 winter in Spain, Mary Cassatt studied Goya alongside Velázquez at the Prado, admiring his sharp graphic boldness and vivid modern characters."
      },
      {
        "targetId": "mp-sargent-swinton",
        "dir": "out",
        "label": "Copied by Sargent in Madrid (1879)",
        "note": "On his 1879 trip to Madrid, Sargent studied Goya's electric brushwork and dramatic velvety blacks alongside Velázquez at the Prado."
      }
    ]
  },
  {
    "id": "mp-ingres-grande-odalisque",
    "localPath": "./assets/masterpieces/ingres-grande-odalisque.jpg",
    "imageAspect": 1.7952,
    "title": "Grande Odalisque",
    "artist": "Jean-Auguste-Dominique Ingres",
    "date": "1814",
    "medium": "Oil on canvas",
    "widthCm": 162,
    "heightCm": 91,
    "collection": "Musée du Louvre, Paris",
    "frameStyle": "gilt",
    "isFlagship": true,
    "description": "Commissioned by Napoleon's sister Caroline Murat, Ingres deliberately elongated the figure's spine and curved limbs beyond strict anatomy to achieve an unbroken, porcelain-smooth Neoclassical line.",
    "sector": 1,
    "ring": 5,
    "connections": [
      {
        "targetId": "mp-school-of-athens",
        "dir": "in",
        "label": "Modeled on Raphael's pure line",
        "note": "Devoted to Raphael above every master, Ingres distilled Raphael's serene linear grace into the languid, porcelain-smooth contours of Grande Odalisque."
      },
      {
        "targetId": "mp-degas-dance-class",
        "dir": "out",
        "label": "'Draw lines, young man!' (1855)",
        "note": "Meeting the 75-year-old Ingres in 1855, young Edgar Degas received the lifelong motto 'Draw lines, young man, many lines'—making disciplined draftsmanship the spine of his art."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "out",
        "label": "Renoir's 1880s 'Ingres period'",
        "note": "Dissatisfied with Impressionism's dissolving edges after 1881, Renoir turned directly to Ingres's crisp, sculptural linear clarity for his disciplined mid-1880s 'Ingres period.'"
      },
      {
        "targetId": "mp-grande-jatte",
        "dir": "out",
        "label": "Trained under Ingres's pupil Lehmann",
        "note": "Seurat studied at the École des Beaux-Arts under Ingres's devoted disciple Henri Lehmann, carrying Ingres's poised, geometric silhouette purity straight into La Grande Jatte."
      },
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "Expressive distortion & arabesque",
        "note": "Matisse admired how Ingres willingly bent strict anatomy—adding extra vertebrae to Grande Odalisque's back—for the sake of sinuous rhythm and decorative unity."
      },
      {
        "targetId": "mp-modigliani-juan-gris",
        "dir": "out",
        "label": "Elongated linear grace",
        "note": "Ingres's elongated necks and unbroken, lyrical contour lines offered a direct French precedent for Modigliani's sleek modernist portraits."
      },
      {
        "targetId": "mp-gorky-golden-brown",
        "dir": "out",
        "label": "Gorky's studio touchstone for line",
        "note": "Arshile Gorky revered Ingres's razor-sharp draftsmanship—keeping reproductions of Ingres in his New York studio—and fused Ingres's taut line into Abstract Expressionism."
      }
    ]
  },
  {
    "id": "mp-constable-hay-wain",
    "localPath": "./assets/masterpieces/constable-hay-wain.jpg",
    "imageAspect": 1.4496,
    "title": "The Hay Wain",
    "artist": "John Constable",
    "date": "1821",
    "medium": "Oil on canvas",
    "widthCm": 185.4,
    "heightCm": 130.2,
    "collection": "The National Gallery, London",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Painted on a six-foot scale usually reserved for history painting, Constable's sunlit Suffolk river crossing—dotted with sparkling flecks of unmixed paint—won gold at the 1824 Paris Salon and electrified French painting.",
    "sector": 1,
    "ring": 5,
    "connections": [
      {
        "targetId": "mp-rubens-fall-of-phaeton",
        "dir": "in",
        "label": "Revered Rubens's sunlit landscapes",
        "note": "Constable studied Rubens's landscapes in London closely, admiring how Rubens captured dew, passing showers, and radiant warmth across sweeping fields."
      },
      {
        "targetId": "mp-liberty-leading",
        "dir": "out",
        "label": "1824 Paris Salon colour shock",
        "note": "When The Hay Wain won gold at the 1824 Paris Salon, Delacroix was so electrified by Constable's sparkling broken greens that he repainted the background of The Massacre at Chios on the spot."
      },
      {
        "targetId": "mp-cole-oxbow",
        "dir": "out",
        "label": "Cole's 1829–31 London visit",
        "note": "During his 1829–31 stay in London, Thomas Cole encountered Constable's vivid sky studies and fresh rural naturalism, enriching his Hudson River storm clouds."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "out",
        "label": "Studied in London (1870–71)",
        "note": "Fleeing the Franco-Prussian War to London in 1870–71, Pissarro studied Constable's outdoor sketches and sparkling light, crediting Constable and Turner with guiding Impressionism."
      },
      {
        "targetId": "mp-impression-sunrise",
        "dir": "out",
        "label": "London cloud & light studies (1870–71)",
        "note": "Alongside Turner in London (1870–71), Monet examined Constable's fleeting clouds and sunlit water reflections—reinforcing his commitment to painting instant weather outdoors."
      }
    ]
  },
  {
    "id": "mp-courbet-painters-studio",
    "localPath": "./assets/masterpieces/courbet-painters-studio.jpg",
    "imageAspect": 1.6976,
    "title": "The Painter's Studio (A Real Allegory)",
    "artist": "Gustave Courbet",
    "date": "1855",
    "medium": "Oil on canvas",
    "widthCm": 598,
    "heightCm": 361,
    "collection": "Musée d'Orsay, Paris",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Rejected by the 1855 Paris Exposition Universelle, Courbet built his own Pavilion of Realism to exhibit this six-meter manifesto placing himself at the center between everyday French society on the left and his circle of poets and patrons (including Baudelaire) on the right.",
    "sector": 1,
    "ring": 5,
    "connections": [
      {
        "targetId": "mp-caravaggio-calling-matthew",
        "dir": "in",
        "label": "Baroque dark light & raw realism",
        "note": "Rejecting polished academic idealism, Courbet echoed Caravaggio's earthy everyday models and shadowed studio atmosphere across his Realist manifestos."
      },
      {
        "targetId": "mp-night-watch",
        "dir": "in",
        "label": "Studied Rembrandt in Amsterdam",
        "note": "Visiting Amsterdam in 1846–47, Courbet absorbed Rembrandt's earthy warmth and tactile impasto, carrying them into his monumental Realist canvases."
      },
      {
        "targetId": "mp-las-meninas",
        "dir": "in",
        "label": "Echoing Velázquez's studio staging",
        "note": "Like Las Meninas two centuries earlier, Courbet placed himself at the center of a vast studio canvas, replacing royal courtiers with everyday French citizens and bohemian friends."
      },
      {
        "targetId": "mp-whistlers-mother",
        "dir": "out",
        "label": "Painted together at Trouville (1865)",
        "note": "Young Whistler fell under Courbet's spell in Paris and spent autumn 1865 painting seascapes side by side with Courbet at Trouville before pivoting toward Whistler's subtler tonalism."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "out",
        "label": "Pavilion of Realism → Salon defiance",
        "note": "Courbet's bold 1855 Pavilion of Realism established the blueprint for independent avant-garde exhibitions—a path Manet followed directly with his own 1867 pavilion."
      },
      {
        "targetId": "mp-pissarro-jalais-hill",
        "dir": "out",
        "label": "Palette-knife rural realism (1867)",
        "note": "In Jalais Hill, Pontoise, Pissarro directly adopted Courbet's thick palette-knife brushwork and unromanticized view of rural French hillsides."
      },
      {
        "targetId": "mp-monet-sainte-adresse",
        "dir": "out",
        "label": "Normandy & Fontainebleau visits",
        "note": "Courbet visited young Monet at Fontainebleau and on the Normandy coast in the mid-1860s, encouraging Monet's vigorous, broad outdoor brushwork and open seascapes."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "Cézanne's palette-knife years",
        "note": "In the 1860s young Cézanne painted heavily with a palette knife in direct homage to Courbet's rugged, sculptural pigment before lightening his palette with Pissarro."
      },
      {
        "targetId": "mp-two-sisters",
        "dir": "out",
        "label": "Renoir's 1860s Realist foundation",
        "note": "In the 1860s young Renoir painted vigorous dark-toned canvases directly inspired by Courbet's tactile paint handling before brightening into Impressionism."
      }
    ]
  },
  {
    "id": "mp-pissarro-jalais-hill",
    "localPath": "./assets/masterpieces/pissarro-jalais-hill.jpg",
    "imageAspect": 1.3196,
    "title": "Jalais Hill, Pontoise",
    "artist": "Camille Pissarro",
    "date": "1867",
    "medium": "Oil on canvas",
    "widthCm": 114.9,
    "heightCm": 87,
    "collection": "The Metropolitan Museum of Art, New York",
    "frameStyle": "warm-oak",
    "isFlagship": false,
    "description": "Praised by Émile Zola at the 1868 Salon for its unvarnished truth to the French countryside, Pissarro's sunlit Pontoise hillside marks the hinge from Courbet's solid Realism into bright plein-air Impressionism.",
    "sector": 1,
    "ring": 6,
    "connections": [
      {
        "targetId": "mp-constable-hay-wain",
        "dir": "in",
        "label": "Constable's outdoor light in London",
        "note": "During his 1870–71 exile in London with Monet, Pissarro studied Constable closely, writing later of how Constable's broken brushwork anticipated Impressionism."
      },
      {
        "targetId": "mp-courbet-painters-studio",
        "dir": "in",
        "label": "Courbet's dense Realist brushwork",
        "note": "Painted with sturdy palette-knife impasto and zero picturesque artifice, Jalais Hill reflects Pissarro's early debt to Gustave Courbet's Realism."
      },
      {
        "targetId": "mp-fighting-temeraire",
        "dir": "in",
        "label": "Turner's atmospheric light in London",
        "note": "Exiled in London during 1870–71, Pissarro studied Turner alongside Constable, marveling at Turner's radiant light and snow-bright atmosphere."
      },
      {
        "targetId": "mp-impression-sunrise",
        "dir": "out",
        "label": "Co-founded Impressionism (1874)",
        "note": "Close friends from 1859 and London companions in 1870–71, Pissarro and Monet co-founded the independent Impressionist exhibitions—with Pissarro exhibiting in all eight."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "out",
        "label": "Mentored Cézanne at Pontoise",
        "note": "Painting side by side with Cézanne at Pontoise and Auvers (1872–74), Pissarro coaxed him out of dark tones into bright outdoor colour; Cézanne later listed himself as 'pupil of Pissarro.'"
      },
      {
        "targetId": "mp-gauguin-day-of-the-god",
        "dir": "out",
        "label": "Taught stockbroker Gauguin to paint",
        "note": "Pissarro mentored amateur painter Paul Gauguin at Pontoise in 1879–83 and sponsored his entry into the Impressionist exhibitions, launching Gauguin's artistic career."
      },
      {
        "targetId": "mp-cassatt-childs-bath",
        "dir": "out",
        "label": "Impressionist printmaking ally",
        "note": "Pissarro exhibited alongside Cassatt in the Impressionist shows and collaborated with Cassatt and Degas on experimental etchings for Le Jour et la Nuit in 1879–80."
      },
      {
        "targetId": "mp-grande-jatte",
        "dir": "out",
        "label": "Championed Seurat in 1886",
        "note": "At age fifty-five, Pissarro boldly adopted Seurat's Pointillist dots (1885–90) and insisted that Seurat's La Grande Jatte be included in the 1886 eighth Impressionist exhibition."
      },
      {
        "targetId": "mp-signac-les-andelys",
        "dir": "out",
        "label": "Introduced Signac to Seurat (1885)",
        "note": "In autumn 1885 Pissarro embraced Divisionism, introduced Signac and Seurat into the Impressionist circle, and traded colour-theory letters with Signac."
      },
      {
        "targetId": "mp-vangogh-self-portrait",
        "dir": "out",
        "label": "Guided Van Gogh in Paris (1886)",
        "note": "When Van Gogh arrived in Paris in 1886, Pissarro urged him to banish muddy earth tones and paint with pure luminous complementaries—transforming Van Gogh's palette overnight."
      }
    ]
  },
  {
    "id": "mp-degas-dance-class",
    "localPath": "./assets/masterpieces/degas-dance-class.jpg",
    "imageAspect": 0.8713,
    "title": "The Dance Class (La Classe de danse)",
    "artist": "Edgar Degas",
    "date": "1874",
    "medium": "Oil on canvas",
    "widthCm": 75,
    "heightCm": 85,
    "collection": "Musée d'Orsay, Paris",
    "frameStyle": "warm-oak",
    "isFlagship": true,
    "description": "Catching ballet dancers off-guard during an examination under master Jules Perrot, Degas tilts the polished floorboards sharply upward and crops the foreground figures with the daring asymmetry of a Japanese print or snapshot.",
    "sector": 1,
    "ring": 6,
    "connections": [
      {
        "targetId": "mp-ingres-grande-odalisque",
        "dir": "in",
        "label": "Mentored by Ingres's advice (1855)",
        "note": "After meeting Ingres in 1855, Degas revered him above all modern French painters, anchoring his candid Impressionist ballet scenes in razor-sharp classical drawing."
      },
      {
        "targetId": "mp-great-wave",
        "dir": "in",
        "label": "Ukiyo-e framing & candid motion",
        "note": "Studying Hokusai's prints and sketchbooks in Paris, Degas adopted their steep tilted floors, cropped edges, and unposed diagonal motion."
      },
      {
        "targetId": "mp-hiroshige-plum-garden",
        "dir": "in",
        "label": "Hiroshige's daring edge cropping",
        "note": "Like Hiroshige's Edo woodblocks, Degas pushes his main figures off-center and slices dancers across the picture edges to create snapshot immediacy."
      },
      {
        "targetId": "mp-manet-fifer",
        "dir": "in",
        "label": "Close friend & modern-life ally",
        "note": "Closely linked with Manet from the early 1860s, Degas shared his crisp, unromantic eye for contemporary Paris while pushing composition into daring asymmetry."
      },
      {
        "targetId": "mp-paris-street",
        "dir": "out",
        "label": "Steep angles & candid urbanity",
        "note": "Degas's sharp, tilted perspectives and cropped modern Parisians strongly influenced Caillebotte's sweeping architectural boulevards."
      },
      {
        "targetId": "mp-cassatt-childs-bath",
        "dir": "out",
        "label": "Invited Cassatt to Impressionism (1877)",
        "note": "Impressed by Cassatt's work in 1877, Degas invited her to join the Impressionists; the two became lifelong collaborators, printmaking partners, and each other's fiercest critics."
      },
      {
        "targetId": "mp-gauguin-day-of-the-god",
        "dir": "out",
        "label": "Early champion & collector of Gauguin",
        "note": "Degas championed Gauguin when few others would—buying his Tahitian canvases in the 1890s—and Gauguin deeply admired Degas's bold, simplified linear draftsmanship."
      },
      {
        "targetId": "mp-sargent-swinton",
        "dir": "out",
        "label": "Modern Parisian staging",
        "note": "Working in Paris in the 1870s–80s, Sargent admired Degas's candid theatrical lighting and unexpected compositional angles."
      }
    ]
  },
  {
    "id": "mp-fang-ngil-mask",
    "localPath": "./assets/masterpieces/fang-ngil-mask.jpg",
    "imageAspect": 0.5172,
    "title": "Ngil Mask (Fang Mask, Gabon)",
    "artist": "Fang Sculptor (Gabon)",
    "date": "19th century",
    "medium": "Carved wood with kaolin pigment (photograph)",
    "widthCm": 35.7,
    "heightCm": 69,
    "collection": "Musée du quai Branly – Jacques Chirac (Pavillon des Sessions, Louvre)",
    "frameStyle": "dark-wood",
    "isFlagship": true,
    "description": "Carved in Gabon for the Fang Ngil initiation society, this elongated kaolin-whitened face reduces human features to austere heart-shaped brow arches, a razor-straight nose ridge, and calm slit eyes—forms that transformed Paris modernism after 1906.",
    "sector": 4,
    "ring": 6,
    "connections": [
      {
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "Bought by Matisse in Paris (1906)",
        "note": "In 1906 Matisse acquired a Central African carving in Paris and showed it to Picasso—sparking a modernist breakthrough that freed Fauvist portraiture from academic European anatomy."
      },
      {
        "targetId": "mp-gris-picasso",
        "dir": "out",
        "label": "Bateau-Lavoir Cubist catalyst",
        "note": "In the Montmartre studio circle around Picasso (who collected Fang and Grebo masks), African sculptural abstraction showed early Cubists how to build faces from crisp intersecting planes."
      },
      {
        "targetId": "mp-modigliani-juan-gris",
        "dir": "out",
        "label": "Elongated oval & almond eyes",
        "note": "Modigliani studied Fang and Baule masks in Paris museums and dealer shops, translating their serene white-arched brows, slender nose bridges, and calm slit eyes directly into his portraits."
      }
    ]
  },
  {
    "id": "mp-hilma-ten-largest-5",
    "localPath": "./assets/masterpieces/hilma-ten-largest-5.jpg",
    "imageAspect": 0.739,
    "title": "The Ten Largest, No. 5, Adulthood",
    "artist": "Hilma af Klint",
    "date": "1907",
    "medium": "Tempera on paper mounted on canvas",
    "widthCm": 240,
    "heightCm": 328,
    "collection": "Hilma af Klint Foundation (Moderna Museet, Stockholm)",
    "frameStyle": "float-maple",
    "isFlagship": true,
    "description": "Painted in Stockholm in 1907—years before Kandinsky's or Mondrian's first pure abstractions—Hilma af Klint's towering three-meter tempera charts human maturity through floating geometric orbs, botanical spirals, and luminous lilac space.",
    "sector": 2,
    "ring": 7,
    "connections": [
      {
        "targetId": "mp-composition-8",
        "dir": "out",
        "label": "Shared Theosophical abstraction (1907)",
        "note": "Working within the same European Theosophical and Rudolf Steiner milieu (Steiner visited af Klint's Stockholm studio in 1908), Hilma af Klint painted pure abstractions years before Kandinsky's 1910s breakthrough."
      },
      {
        "targetId": "mp-mondrian-composition-1921",
        "dir": "out",
        "label": "Cosmic geometry & Theosophy",
        "note": "Predating Mondrian's 1909 entry into the Dutch Theosophical Society, af Klint pioneered symbolic geometric abstraction to make invisible spiritual harmonies visible."
      },
      {
        "targetId": "mp-malevich-suprematist",
        "dir": "out",
        "label": "Early spiritual geometry (1907–15)",
        "note": "Across the same 1906–15 northern European spiritualist wave, af Klint and Malevich independently reduced painting to floating geometric symbols suspended in pure space."
      }
    ]
  },
  {
    "id": "mp-duchamp-fountain-1917",
    "localPath": "./assets/masterpieces/duchamp-fountain-1917.jpg",
    "imageAspect": 0.766,
    "title": "Fountain (Photographed by Alfred Stieglitz)",
    "artist": "Marcel Duchamp",
    "date": "1917",
    "medium": "Porcelain readymade; gelatin silver print by Alfred Stieglitz",
    "widthCm": 47,
    "heightCm": 61,
    "collection": "Original lost; 1917 photograph published in The Blind Man",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "description": "Submitted under the pseudonym 'R. Mutt' to the 1917 Society of Independent Artists in New York and immortalized by Alfred Stieglitz's photograph, Duchamp's inverted porcelain urinal redirected 20th-century art from hand-craft toward concept and choice.",
    "sector": 1,
    "ring": 8,
    "connections": [
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "Early Cézanne & Cubist stepping stone",
        "note": "Duchamp's radical break with traditional craft began after he mastered Cézanne's modernist planes and Cubist geometry in Paris (1910–12)."
      },
      {
        "targetId": "mp-gris-picasso",
        "dir": "in",
        "label": "Beyond Paris Cubism (1912–17)",
        "note": "Having exhibited alongside the Paris Cubists in 1912, Duchamp concluded that painting's next revolution lay in conceptual choice rather than faceted brushwork."
      },
      {
        "targetId": "mp-stella-brooklyn-bridge",
        "dir": "out",
        "label": "New York Arensberg circle (1915–20)",
        "note": "Close friends in Walter and Louise Arensberg's New York salon, Duchamp championed Joseph Stella's machine-age modernism and photographed him in his studio."
      },
      {
        "targetId": "mp-demuth-figure-5",
        "dir": "out",
        "label": "Allies in 1917 New York Dada",
        "note": "Charles Demuth was one of Duchamp's closest New York friends—defending Fountain in 1917—and wove Duchamp's sharp verbal-visual wit into his poster portraits."
      },
      {
        "targetId": "mp-tanguy-belomancy-1927",
        "dir": "out",
        "label": "Dada anarchy → Paris Surrealism",
        "note": "Duchamp's Dada provocation and chance-based art helped catalyze André Breton's Paris Surrealist circle, and Duchamp later reunited with Tanguy in wartime exile in America."
      },
      {
        "targetId": "mp-algorithmic-plotter-1968",
        "dir": "out",
        "label": "Chance rules → algorithmic art",
        "note": "Duchamp's shift from hand-rendered craft to conceptual systems and chance procedures (3 Standard Stoppages, 1913–14) laid the intellectual foundation for 1960s rule-based computer art."
      }
    ]
  },
  {
    "id": "mp-tanguy-belomancy-1927",
    "localPath": "./assets/masterpieces/tanguy-belomancy-1927.jpg",
    "imageAspect": 0.6883,
    "title": "Belomancy I (Belomancie I)",
    "artist": "Yves Tanguy",
    "date": "1927",
    "medium": "Oil on canvas",
    "widthCm": 38,
    "heightCm": 55,
    "collection": "Museo Nacional Centro de Arte Reina Sofía, Madrid",
    "frameStyle": "modern-black",
    "isFlagship": false,
    "description": "Painted two years after joining André Breton's Paris Surrealist circle, Tanguy's eerie, horizon-blended dreamscape suspends enigmatic geometric sightlines, smoke wisps, and pale biomorphic forms across an infinite psychic seabed.",
    "sector": 1,
    "ring": 8,
    "connections": [
      {
        "targetId": "mp-bosch-earthly-delights",
        "dir": "in",
        "label": "Bosch's visionary dreamscapes",
        "note": "Like fellow Paris Surrealists, Yves Tanguy looked back to Hieronymus Bosch's uncanny organic inventions as a deep historical precursor to Surrealist worlds."
      },
      {
        "targetId": "mp-duchamp-fountain-1917",
        "dir": "in",
        "label": "From Dada to Surrealism",
        "note": "Emerging from the Paris Dada revolution sparked by Duchamp, Yves Tanguy traded readymade irony for uncanny painted dreamscapes and later shared exile with Duchamp in the U.S."
      },
      {
        "targetId": "mp-gorky-golden-brown",
        "dir": "out",
        "label": "Surrealist ally & Connecticut neighbor",
        "note": "After arriving in the United States in 1939, Tanguy became Arshile Gorky's Surrealist colleague and Connecticut neighbor, helping unlock Gorky's luminous, fluid biomorphic style."
      }
    ]
  },
  {
    "id": "mp-rivera-history-mexico",
    "localPath": "./assets/masterpieces/rivera-history-mexico.jpg",
    "imageAspect": 1.3333,
    "title": "The History of Mexico (Tierra y Libertad, detail)",
    "artist": "Diego Rivera",
    "date": "1929–35",
    "medium": "Fresco mural (detail)",
    "widthCm": 280,
    "heightCm": 210,
    "collection": "Palacio Nacional, Mexico City",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "description": "Fusing Italian Trecento fresco craft learned in Padua and Florence with Parisian Cubist rhythm and indigenous Mexican heritage, Rivera's monumental National Palace murals turned public architecture into a sweeping narrative of revolution.",
    "sector": 0,
    "ring": 8,
    "connections": [
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "in",
        "label": "Studied Giotto's frescoes (1920–21)",
        "note": "During a pivotal 1920–21 journey through Italy, Rivera filled notebooks with studies of Giotto's buon fresco staging, reviving monumental narrative wall painting in Mexico City."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "Paris grounding in Cézanne",
        "note": "Through a decade in Paris (1911–21), Rivera absorbed Cézanne's architectural density, using it to organize crowds of dozens of figures across giant National Palace walls."
      },
      {
        "targetId": "mp-gris-picasso",
        "dir": "in",
        "label": "Cubist geometry from Montparnasse",
        "note": "Before turning to public murals, Rivera spent 1913–17 painting Cubist works alongside Juan Gris in Paris, retaining their bold interlocking spatial rhythms."
      },
      {
        "targetId": "mp-modigliani-juan-gris",
        "dir": "in",
        "label": "Montparnasse studio friendship",
        "note": "A close Paris companion of Modigliani (who painted his portrait in 1914), Rivera carried a similar bold, sculptural simplification of faces into his Mexican murals."
      },
      {
        "targetId": "mp-gorky-golden-brown",
        "dir": "out",
        "label": "Sparked 1930s U.S. WPA murals",
        "note": "Rivera's landmark 1930–34 U.S. murals helped inspire the New Deal WPA Federal Art Project—under which Arshile Gorky painted ambitious public murals for Newark Airport."
      }
    ]
  },
  {
    "id": "mp-gorky-golden-brown",
    "localPath": "./assets/masterpieces/gorky-golden-brown.jpg",
    "imageAspect": 1.2724,
    "title": "Golden Brown Painting",
    "artist": "Arshile Gorky",
    "date": "1943–44",
    "medium": "Oil on canvas",
    "widthCm": 141.1,
    "heightCm": 111.3,
    "collection": "Mildred Lane Kemper Art Museum, Washington University in St. Louis",
    "frameStyle": "modern-black",
    "isFlagship": true,
    "description": "Synthesizing Cézanne's structure, Kandinsky's colour, and Surrealist automatism during his breakthrough 1943–44 rural summers, Armenian-born New York painter Arshile Gorky forged the direct bridge from European Surrealism into American Abstract Expressionism.",
    "sector": 0,
    "ring": 8,
    "connections": [
      {
        "targetId": "mp-ingres-grande-odalisque",
        "dir": "in",
        "label": "Revered Ingres's surgical line",
        "note": "Gorky studied Ingres obsessively alongside Cézanne and Picasso, carrying Ingres's taut, calligraphic contour straight into biomorphic abstraction."
      },
      {
        "targetId": "mp-tanguy-belomancy-1927",
        "dir": "in",
        "label": "Surrealist dialogue with Tanguy",
        "note": "Immersed in the exiled Paris Surrealists in New York and Connecticut—including his neighbor Yves Tanguy—Gorky freed his canvases into floating, organic shapes."
      },
      {
        "targetId": "mp-rivera-history-mexico",
        "dir": "in",
        "label": "WPA mural movement catalyst",
        "note": "Working on New Deal WPA murals in the 1930s—a public-art wave directly galvanized by Diego Rivera's American frescoes—sharpened Gorky's command of sweeping scale."
      },
      {
        "targetId": "mp-cezanne-marseille",
        "dir": "in",
        "label": "Apprenticed to Cézanne (late 1920s)",
        "note": "Believing 'without tradition art is no good,' Gorky first mastered Cézanne's faceted spatial construction in the late 1920s before evolving toward Abstract Expressionism."
      },
      {
        "targetId": "mp-gris-picasso",
        "dir": "in",
        "label": "1930s Synthetic Cubist foundation",
        "note": "Gorky spent a decade absorbing Synthetic Cubism's flattened space in New York, using its discipline as the springboard for Golden Brown Painting's drifting forms."
      },
      {
        "targetId": "mp-composition-8",
        "dir": "in",
        "label": "Kandinsky's free-floating lyricism",
        "note": "Seeing Kandinsky's luminous improvisations in New York helped Gorky break free of rigid Cubist grids, floating thin washes and calligraphic lines across Golden Brown Painting."
      },
      {
        "targetId": "mp-generative-harmonic-2026",
        "dir": "out",
        "label": "Biomorphic flow → 2026 streamlines",
        "note": "Bridging European Surrealism into American Abstract Expressionism, Gorky's fluid organic line and drifting washes echo in contemporary procedural flow-field art."
      }
    ]
  }
];

export const MASTERPIECE_BY_ID = new Map(MASTERPIECES.map((m) => [m.id, m]));

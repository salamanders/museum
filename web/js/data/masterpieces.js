// Catalogue data for the 69 locally stored works spanning c. 45,500 BCE to 2026 CE.
// widthCm / heightCm are the holding institution's published dimensions (or exhibition scale for cave/digital studies).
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
    "ring": 7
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
        "targetId": "mp-school-of-athens",
        "dir": "out",
        "label": "Studied by Raphael",
        "note": "Raphael arrived in Florence around 1504, studied Leonardo closely, and is thought to have given Plato Leonardo's features."
      },
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "in",
        "label": "Return to nature",
        "note": "In his notebooks, Leonardo singled out Giotto as the painter who broke with medieval convention by studying nature directly."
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
    "ring": 8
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
        "targetId": "mp-great-wave",
        "dir": "out",
        "label": "VOC prints & Prussian blue",
        "note": "Through Dutch trade at Dejima, European optics and Berlin blue pigment reached Edo printmakers including Hokusai."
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
    "ring": 6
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
    "ring": 3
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
        "targetId": "mp-liberty-leading",
        "dir": "out",
        "label": "Chiaroscuro → Romantic drama",
        "note": "Delacroix deeply admired Rembrandt's dramatic light and dark contrasts as a counterweight to cool academic drawing."
      },
      {
        "targetId": "mp-mughal-forktail",
        "dir": "in",
        "label": "Rembrandt's Mughal drawings",
        "note": "Rembrandt collected Mughal miniatures in Amsterdam and made around twenty-five pen-and-wash copies of them in the 1650s."
      },
      {
        "targetId": "mp-great-wave",
        "dir": "out",
        "label": "Dutch trade at Dejima",
        "note": "Dutch VOC traders at Nagasaki’s Dejima island brought European perspective prints and synthetic Prussian blue pigment to Edo Japan."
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
        "targetId": "mp-durer-self-portrait",
        "dir": "out",
        "label": "Perspective crosses the Alps",
        "note": "Albrecht Dürer absorbed Italian Renaissance perspective and proportion theory and spread it across Northern Europe."
      },
      {
        "targetId": "mp-giotto-lamentation",
        "dir": "in",
        "label": "Giotto's spatial breakthrough",
        "note": "Giotto's solid figures and architectural staging in Padua set in motion the Renaissance tradition Raphael perfected in Rome."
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
        "targetId": "mp-grande-jatte",
        "dir": "out",
        "label": "Systematised by Seurat",
        "note": "Seurat found Impressionist colour too instinctive and sought to turn broken light into a scientific system."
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
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "Pointillism → Fauvism",
        "note": "Matisse spent the summer of 1904 painting with Signac in Saint-Tropez before liberating those pure touches into Fauvism in 1905."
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
    "ring": 7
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
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "Paved the way for Fauvism",
        "note": "Gauguin's flat, unmodulated planes of arbitrary colour helped inspire Matisse and the Fauves to break from realistic hues."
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
        "targetId": "mp-algorithmic-plotter-1968",
        "dir": "out",
        "label": "De Stijl → algorithmic code",
        "note": "Pioneers of 1960s computer art explicitly translated Mondrian's geometric grids into mathematical plotter rules."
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
        "targetId": "mp-algorithmic-plotter-1968",
        "dir": "out",
        "label": "Bauhaus grammar → computer art",
        "note": "Kandinsky's geometric theory of point, line, and plane became a foundational reference for early algorithmic artists."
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
        "targetId": "mp-limbourg-october",
        "dir": "in",
        "label": "Franco-Flemish illumination",
        "note": "The Limbourg Brothers' razor-sharp miniature realism and cast shadows immediately preceded Van Eyck's oil panels."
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
    "ring": 6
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
        "targetId": "mp-gris-picasso",
        "dir": "out",
        "label": "Foundation of Cubism",
        "note": "Cézanne's faceted, geometric landscape zones inspired Braque, Picasso, and Juan Gris to fracture space into Cubist planes."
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
    "ring": 6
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
        "targetId": "mp-composition-8",
        "dir": "out",
        "label": "Kandinsky's 1896 epiphany",
        "note": "Standing before a Monet Haystack in Moscow in 1896, Kandinsky realised a painting could move him without a recognisable object."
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
    "ring": 6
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
    "ring": 6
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
    "ring": 8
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
        "targetId": "mp-composition-8",
        "dir": "out",
        "label": "Bauhaus colleagues in Weimar",
        "note": "Paul Klee and Wassily Kandinsky taught side by side at the Weimar Bauhaus in 1922–23, sharing ideas on geometric colour and form."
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
        "targetId": "mp-modigliani-juan-gris",
        "dir": "out",
        "label": "Elongated expressive form",
        "note": "El Greco's stretched, austere verticality anticipated the elongated proportions of early 20th-century modernists like Modigliani."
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
    "description": "Three boys and a veteran fisherman heel across choppy Gloucester Harbor in a catboat. Completed for the 1876 American Centennial, its crisp outdoor light and diagonal energy became an emblem of post-Civil War American realism."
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
        "targetId": "mp-great-wave",
        "dir": "out",
        "label": "Void, mist & dramatic silhouette",
        "note": "Tōhaku’s ink-wash mastery of negative space and asymmetrical tension echoed centuries later in Edo prints like Hokusai’s Great Wave."
      },
      {
        "targetId": "mp-fan-kuan-travelers",
        "dir": "in",
        "label": "Song monochrome ink lineage",
        "note": "Northern Song masters like Fan Kuan shaped the Zen ink-wash (suibokuga) tradition that Tōhaku distilled into mist and void."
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
        "targetId": "mp-matisse-woman-hat",
        "dir": "out",
        "label": "Studied by Matisse (1910)",
        "note": "Matisse visited the 1910 Munich Islamic Art exhibition and credited Persian miniatures with revealing how pure colour creates flat, luminous space."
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
    "description": "Painted by Upper Paleolithic artists deep inside the limestone galleries of Lascaux using earth ochres and manganese black, capturing the vitality of Ice Age fauna with swift contour and shaded volume."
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
    "description": "Upper Paleolithic artists used the natural rock bosses of Altamira's ceiling to give three-dimensional bulk to curled bison painted in charcoal outline and glowing iron-oxide ochre."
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
    "description": "From the tomb-chapel of the scribe Nebamun at Thebes. Standing in a papyrus skiff with his family and a tawny marsh cat, Nebamun is shown in canonical profile-and-frontal clarity surrounded by lively birds and fish."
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
    "description": "An early Tang/Six Dynasties silk scroll preserving the gossamer 'spring-silkworm' brushwork of the Eastern Jin master Gu Kaizhi, where fluid ink contours express poise and inner character."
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
        "targetId": "mp-tohaku-pine-trees",
        "dir": "out",
        "label": "Song ink → Japanese suibokuga",
        "note": "Song Dynasty monochrome ink landscapes crossed to Japan via Zen monasteries, laying the foundation for Hasegawa Tōhaku's atmospheric pine screens."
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
      }
    ]
  }
];

export const MASTERPIECE_BY_ID = new Map(MASTERPIECES.map((m) => [m.id, m]));

// Zeile: Titel|Interpret|JJ + Stufe (1 Hit, 2 bekannt, 3 Kenner) + d fuer deutschsprachig|Spotify-Kennung|Genres
// Ohne Spotify-Kennung wird ein Song nicht gezogen. Jahr = erste Veroeffentlichung.
// Genres: S alter Schlager, P Partyschlager, R Rock, O Pop, H Hip-Hop/R&B, D Dance, X sonstige. Das erste ist das Hauptgenre.
// Songs mit Hauptgenre S oder P kommen nur in den Editionen vor, ausser mit k (Evergreen).
const SONGS_RAW={
50:`Rock Around the Clock|Bill Haley & His Comets|541|4Qxbr5ZO7S7vyowoZY5jdh|R
Heartbreak Hotel|Elvis Presley|561|4qt9215OC3AvlOB4wCNbVN|R
Hound Dog|Elvis Presley|561|122CyjRplR3EgJ4fKw1ZE2|R
Jailhouse Rock|Elvis Presley|571|452KBpASS5lZLeJWX9Ixub|R
Blue Suede Shoes|Carl Perkins|562|2XFYfjBjj06WJemdzNIBG8|R
Johnny B. Goode|Chuck Berry|581|4TcX7kCDv4NZW70XNE7Fwp|R
Maybellene|Chuck Berry|552|1Hkss6WnrQJclJdU2sMi0n|R
Roll Over Beethoven|Chuck Berry|562|4bE2Z1UL5GLNxSIreRjLWX|R
Tutti Frutti|Little Richard|551|4dAhVW9M1iNgC8QPlMCSNI|R
Long Tall Sally|Little Richard|562|0k1GUkqtiVO2zHbviqweNY|R
Good Golly, Miss Molly|Little Richard|582|7hWufBKrOHfsn0imex8TJu|R
Great Balls of Fire|Jerry Lee Lewis|571|0TCdRWbiYPaVQ4PL0AtFLh|R
Whole Lotta Shakin' Goin' On|Jerry Lee Lewis|572|50cv23SC1GFDE5TJnofg7X|R
Peggy Sue|Buddy Holly|572|494Xb9e36r0VFetPQuIfiA|R
Everyday|Buddy Holly|573|3ozftYu1yZlCGXkNFBYL6p|R
That'll Be the Day|The Crickets|572|71fdocVjG8vHUovSdEpdpb|R
La Bamba|Ritchie Valens|581|5eFYrtYDPVsjMsOtcjMQnP|R
Donna|Ritchie Valens|583|1PgoJ57AHawwa9lcvIHYir|R
I Walk the Line|Johnny Cash|561|0SHqu1Nlm2Cu6eNbmxHvRA|X
Folsom Prison Blues|Johnny Cash|552|0LTSNmOLBt25GMjHlxp9OR|X
Only You|The Platters|551|36OAGpGirTZuUTomzat16c|O
The Great Pretender|The Platters|552|2uw8G7IDg7NoEyX37Qh8Dm|O
Smoke Gets in Your Eyes|The Platters|581|4GAr3MnTyM5nY0LgfLzVsr|O
Blueberry Hill|Fats Domino|561|003057gC4sO3atWCLDJBoN|O
Ain't That a Shame|Fats Domino|552|36ordvZDZM3hGH920vcEnk|O
What'd I Say|Ray Charles|592|6h4rAPuTPv0iAI1NaF2SRL|X
I Got a Woman|Ray Charles|543|4eHWJt5XHmmpb9p5QUmaWO|X
Mack the Knife|Bobby Darin|591|10TDWedLT0ttwuBETBBWZQ|O
Dream Lover|Bobby Darin|592|6iwYgEl6zoCWKJD3YwmELa|O
Diana|Paul Anka|571|0FXYORye18luPJz5rMKv8O|O
Put Your Head on My Shoulder|Paul Anka|591|7eqNATKM78MkWP6aHGXHEV|O
Volare (Nel blu, dipinto di blu)|Domenico Modugno|581|71hIekopkrYCGgggsBOpVG|O
Summertime Blues|Eddie Cochran|582|1r3EfEj8z7TfMMxNlB6xf9|R
Be-Bop-A-Lula|Gene Vincent|562|6xqUD2oaZ5J3f5SHEG8N9Q|R
Why Do Fools Fall in Love|Frankie Lymon & The Teenagers|562|7lno552Xg8Oo9kFj8KIjK7|O
Wake Up Little Susie|The Everly Brothers|572|1TigJKPliSy8SUFcpk7vYZ|O
All I Have to Do Is Dream|The Everly Brothers|581|4uiRlVrJMZs2OK3cdnONPr|O
Bye Bye Love|The Everly Brothers|572|3FOXmp6chNYA69div6UtC2|O
You Send Me|Sam Cooke|572|24lvdbt9pS7DFEjhEWSl49|X
I Put a Spell on You|Screamin' Jay Hawkins|562|4a0SFvdtvuycuqcUH6hcsn|X
Mannish Boy|Muddy Waters|553|15q23v2bv33PKeFsuiWQA8|X
Hoochie Coochie Man|Muddy Waters|543|5F7qmHHRIsYxnVZttf4cr9|X
Smokestack Lightning|Howlin' Wolf|563|3lwEtkVzupZYlETPzvnqy6|X
Bo Diddley|Bo Diddley|553|4FUsQKpFlrL3EPgfL2ToTI|X
Sh-Boom|The Chords|543|0RX37HHWNSu9zFMtG35nQg|O
Mr. Sandman|The Chordettes|541|4fhSam5co5j5k9vRxO4v35|O
Lollipop|The Chordettes|581|2aK831vDilPQtP3y4XcAsI|O
Que Sera, Sera|Doris Day|561|3lZKDVtIIJ7BrzMbIm5Lab|X
Fever|Peggy Lee|581|4LlWtrEbiYevZSPnygioGf|X
That's Amore|Dean Martin|531|1MfHkpXhhKMfqXiiCZFpBA|X
Sway|Dean Martin|541|3QyPsavxL681NX7SPVGd5T|X
Memories Are Made of This|Dean Martin|552|2NqpaHct1cbjo5OMKVgxq1|X
Day-O (Banana Boat Song)|Harry Belafonte|561|70pxDuMZGddoiGrT5Nz8fC|X
Tequila|The Champs|581|2LJoarxvQbsexcatee592O|O
Sleep Walk|Santo & Johnny|592|5eBWjtxqVpHhHgHeguF9pw|O
Take Five|The Dave Brubeck Quartet|591|1hVXZoSAkZ3P5Lp6fKOcgx|X
So What|Miles Davis|593|7ebs7Fd1U22xdwsy7kooQh|X
I've Got You Under My Skin|Frank Sinatra|561|7ur8NGbrtu4Yd83GyXNVAE|X
Young at Heart|Frank Sinatra|533|0QbRfr3pJtHGxhIpIMYmbN|X
Cheek to Cheek|Ella Fitzgerald & Louis Armstrong|562|3XpT7JYOuiR83a9UV9G7I7|X
Milord|Édith Piaf|592|0qAtbrY5DNGHtAl1L0CQzS|X
Ne me quitte pas|Jacques Brel|592|1ccvjySrnRPLklGHDz2iuF|X
Yakety Yak|The Coasters|582|5cmWnMh5Sqql03PJlPZ84i|O
Poison Ivy|The Coasters|593|2GhZTQOSiDH9HAdlP5t3wS|O
Shout|The Isley Brothers|592|4J7VWj4ibCSw3tCiRKpypm|O
Rockin' Robin|Bobby Day|582|3cglpPboZdbK9kIl2Ed3Np|O
At the Hop|Danny & The Juniors|572|0X1rGmNiBAdqpkeWlaZbmi|O
Come Go with Me|The Del-Vikings|573|1lKrHZn5BQvxkHAYUHv08w|O
Earth Angel|The Penguins|542|7GnMzVWOHLBPcfco4L1GtE|O
In the Still of the Nite|The Five Satins|562|5QEJbqvNNkFWzyF1l8d2Ci|O
Sea of Love|Phil Phillips|593|0TdPo2fSEvO7k3XOYQyjU6|O
Lonesome Town|Ricky Nelson|583|0SsYlkXxZ5vkWOTsKxMfMz|O
Sixteen Tons|Tennessee Ernie Ford|552|4V5nyAUiOMWQlYfO5v6Ais|X
Your Cheatin' Heart|Hank Williams|532|3joic9Zo24FKsNtXaxZjtu|X
Jambalaya|Hank Williams|522|77bWhvAMr3MAqYpkqp7S8D|X
Shake, Rattle and Roll|Big Joe Turner|542|4ygI4JB7xuPOvXLhAOoFdB|O
Rocket 88|Jackie Brenston|513|2WODVps1PWm5KHCXlpe7Mw|O
Unforgettable|Nat King Cole|511|3eQwtgoiVKbaYuX0ITe2fU|X
Singin' in the Rain|Gene Kelly|521|4ObbBKx4mODBr0FZLnOTwJ|X
Jingle Bell Rock|Bobby Helms|571|6TkXViJUO3SA6FMcrNwlD9|X
Santa Baby|Eartha Kitt|531|1vZKP9XURuqMp1SpXGnoyb|X
Rockin' Around the Christmas Tree|Brenda Lee|581|5VtwsWUCoV905CaSElTlIp|X
Marina|Rocco Granata|591|3pFT1UfjSdKwjIS0tWg7ka|S
Tom Dooley|The Kingston Trio|582|3sRiEbfyiTMi1vAFgQB29Z|X
Heimweh|Freddy Quinn|561d|7Hro7v0TBhRDa0VUsiTrfY|S
Die Gitarre und das Meer|Freddy Quinn|592d|19RMnoq9P5cR4uJMGULDvD|S
Pack die Badehose ein|Conny Froboess|511d|7mB5Lq3UKNPpfEsOLKKnSI|S
Sugar Baby|Peter Kraus|581d|2HBQuPMpv7xzjgmANSyKTO|S
Ganz Paris träumt von der Liebe|Caterina Valente|542d|4RqljJJeoMay0fibpRr2h8|S
Am Tag, als der Regen kam|Dalida|592d|5Vm4eWRvuvS0DJC4LgGqCf|S
Der lachende Vagabund|Fred Bertelmann|572d|7IvEgvsjFCkSrRAOxsD3tL|S
Cindy, oh Cindy|Wolfgang Sauer|563d|5w3mCNCVv2bsq6Wqd7vh2C|S
Souvenirs|Bill Ramsey|592d|1XjMvNLoGqObDedRnU5Roe|S
Morgen|Ivo Robić|592d|3RuE1OY6Q1Z0eAk5O7xs1j|S
Tipitipitipso|Caterina Valente|572d|22plydmiCryAey36dbC680|S
Wo meine Sonne scheint|Caterina Valente|572d|7vAjwNlpe76FxvfZ7VW5dv|S
Wenn Teenager träumen|Peter Kraus|582d|1OJJh1dOA8gO1pIjr2Awub|S
In einer kleinen Konditorei|Vico Torriani|573d|4rp7nwoPT7WWP5dVvLXNlB|S
Am 30. Mai ist der Weltuntergang|Golgowsky-Quartett|543d|3h1gIT8aoIqvSvBScHUCxm|S
Ich weiß, was dir fehlt|Peter Alexander|563d|6QErMVnUQCBwoWujQckQ1M|S
Unter fremden Sternen|Freddy Quinn|592d|0oBSl08ADFjd0RKvg0xTTR|S
Der Legionär|Freddy Quinn|583d|653tsOuz4gPeehVUHPpeDF|S
Rock and Roll Music|Chuck Berry|572|3W7U0csuXDCmnnqW5VL1nd|R
Sweet Little Sixteen|Chuck Berry|581|5sZt9j8d7s8XbcPDSX9zXz|R
Lucille|Little Richard|572|1ixk3Qs1WzkexKflOFIupF|R
Keep A-Knockin'|Little Richard|573|7jkPCXETejn3V1wkvu03AC|R
All Shook Up|Elvis Presley|571|6A28sLdLOf9vohN5LVl5KR|R
Love Me Tender|Elvis Presley|561|7oalbFZyfHnpteygftj4NW|R
That's All Right|Elvis Presley|542|6AzZ6bOs8NuHn2HBRurVBm|R
Mystery Train|Elvis Presley|553|0GvhHQbWSnGltjl0je61dI|R
Don't Be Cruel|Elvis Presley|562|1MUsWVRPLaC7ANKcEiMRCl|R
Blue Christmas|Elvis Presley|572|2XU1lvxTc0CMZ6IwRB6ure|R
Oh, Boy!|The Crickets|573|0oSWZ9rFqBaeoR9lvZDBW8|R
Not Fade Away|The Crickets|573|7AK0HDPvjL7yQKgak6qwHS|R
Rave On|Buddy Holly|583|5ur1SlfbptVKcVwYo9IquB|R
C'mon Everybody|Eddie Cochran|581|7ItZM6DMZE2m1X7yIaRxjq|R
Twenty Flight Rock|Eddie Cochran|573|50WqzJtpEgAhWCE2oXNY51|R
See You Later, Alligator|Bill Haley & His Comets|551|68kRHl6x3Oi7ITWNumLGKV|R
Rumble|Link Wray|583|5S7gOHUZrz2UvV77d8kIkx|R
Susie-Q|Dale Hawkins|573|4WSVCXHXTuYTtm9DAfAK8f|R
Red River Rock|Johnny & The Hurricanes|593|4SMQk84sbF1Af5sX2jzIkd|R
Stagger Lee|Lloyd Price|583|1QcdF6tqs2npLxXBe93wDe|R
Lawdy Miss Clawdy|Lloyd Price|523|0gqYQBiXksbJ8dMpkwy9ne|R
Let the Good Times Roll|Shirley & Lee|563|0498Tnk6HUNHz23GQTSTal|R
Move It|Cliff Richard|583|6nXDXAhxPPsWFz75F9uhZh|R
Living Doll|Cliff Richard|592|2ZeXa3QeVTYy12GbqgAVj1|R
Raunchy|Bill Justis|573|7M2NyqIl1p39eTKzieAZde|R
Rebel Rouser|Duane Eddy|583|5H8q4Cbv5jwl4v0ergKeSI|R
Peter Gunn|Duane Eddy|592|3tDjXk5cNB9dqhBRTNGsxH|R
Catch a Falling Star|Perry Como|572|1AiYOD4ShzbPgeLNbK4lpQ|O
Magic Moments|Perry Como|572|52Clgjea1V32qlQCnJ4pg7|O
Papa Loves Mambo|Perry Como|543|62eAoNfrrS84177LOzJMQx|O
Mambo Italiano|Rosemary Clooney|541|0EW9CWkRBFvVhLGBHOWVev|O
Come On-a My House|Rosemary Clooney|513|3GVyT9fBXuEkGs1STo2WHZ|O
Tammy|Debbie Reynolds|573|4SX6MuXZrQRsVv6MI1rWGI|O
Love and Marriage|Frank Sinatra|552|4eM4EWXOkOEq19kMFRYDxD|X
Come Fly with Me|Frank Sinatra|581|6ZLjlEXaqdAFNvLqwMMWHQ|X
Witchcraft|Frank Sinatra|573|55pZXCJplTA0KRofTrcX6G|X
Beyond the Sea|Bobby Darin|591|3KzgdYUlqV6TOG7JCmx2Wg|O
Splish Splash|Bobby Darin|582|6AKr4JzTaEbk0by3i571NR|O
Chances Are|Johnny Mathis|573|2kBLcDZ8UqEgUohZ4lyxL5|O
Misty|Johnny Mathis|593|3PFzan9k6He6MqP4wKbKsv|O
Tu vuò fà l'americano|Renato Carosone|562|7HgG6kaNPUltGHFP6aIS4L|O
Bambino|Dalida|562|5Xvkj8B08wVnzWTPHKYX8A|O
Quizás, quizás, quizás|Nat King Cole|582|5JkNCHkHgW2DlSK8oYRS79|X
Smile|Nat King Cole|542|1oDCK7PW72XEZ1pE5rh87A|X
Personality|Lloyd Price|593|0tGi3jRO26Y7oa1BWJ8nny|O
Lipstick on Your Collar|Connie Francis|592|6k9j9Fn10bsv107KJtDJnh|O
Stupid Cupid|Connie Francis|582|0KM3fzzUBVW0vW7RmFh28v|O
Who's Sorry Now|Connie Francis|572|4bzvhZFlV9UqQ3EmV2i8s4|O`,
60:`She Loves You|The Beatles|631|0qsS2A3hwicJCLtcaR6JRQ|RO
Yesterday|The Beatles|651|3BQHpFgAp4l80e1XslIjNI|RO
Hey Jude|The Beatles|681|1eT2CjXwFXNx6oY5ydvzKU|RO
(I Can't Get No) Satisfaction|The Rolling Stones|651|2PzU4IB8Dr6mxV3lHuaG34|R
Paint It Black|The Rolling Stones|661|5DJ0uWOwU1kPcKPAwARdOY|R
Sympathy for the Devil|The Rolling Stones|681|2YDjnzcrQushN5ds44u87E|R
Good Vibrations|The Beach Boys|661|1b4QRESWX0r0JSpFmRHCew|O
Surfin' U.S.A.|The Beach Boys|631|51NVK0ivYhzzJUMu1CWbWH|O
God Only Knows|The Beach Boys|662|17QTsL4K9B9v4rI8CAIdfC|O
Stand by Me|Ben E. King|611|3SdTKo2uVsxFblQjpScoHy|O
The Twist|Chubby Checker|601|23VAw4iaTfiDyl0Uofdti6|O
Let's Twist Again|Chubby Checker|611|7nef7E3DgFCDk441ApzCSW|O
Can't Help Falling in Love|Elvis Presley|611|6ExiCTyMCtKaA0hxYKOzV7|R
Suspicious Minds|Elvis Presley|691|0EP6z9Aj9Zomfk5txCdf2W|R
In the Ghetto|Elvis Presley|691|3YwJkXeCN62HMzDILgqrN0|R
Oh, Pretty Woman|Roy Orbison|641|52HAHV1j93s5B8GoTNI7DJ|O
Only the Lonely|Roy Orbison|602|0aw559Mg0OQ2jyal5QiEN8|O
Blowin' in the Wind|Bob Dylan|631|18GiV1BaXzPVYpp9rmOg0E|X
Like a Rolling Stone|Bob Dylan|651|0Muez8ucUqZMXIaYONOgF2|X
Mr. Tambourine Man|The Byrds|652|3yVKhOMynkNEGYlQo6JMbY|O
The Sound of Silence|Simon & Garfunkel|641|35eHq3QNgBdbZZ5yPR9Edj|X
Mrs. Robinson|Simon & Garfunkel|681|6iKSKHgjyeDhD8iisd4PLL|X
The Boxer|Simon & Garfunkel|692|76TZCvJ8GitQ2FA1q5dKu0|X
Respect|Aretha Franklin|671|1DzKS1j1XiKJ5HN9bnFGO0|X
I Say a Little Prayer|Aretha Franklin|682|3D8LywxQo4HlnpM3MZsvJz|X
Ain't No Mountain High Enough|Marvin Gaye & Tammi Terrell|671|5VKURKW25ync9ffIg6UqRa|X
I Heard It Through the Grapevine|Marvin Gaye|681|37j56IWzpplKE5zrlQRmxc|X
Where Did Our Love Go|The Supremes|642|5iJi6ljA8nj0drFPMjIhoa|X
You Can't Hurry Love|The Supremes|661|147yyMKUT2mZsOJkO2bn7p|X
My Girl|The Temptations|641|697Ea7YLGGB4LYG7Lzv35O|X
Dancing in the Street|Martha & The Vandellas|642|1OAT0f5QEAt9tBuplNzCEI|O
Please Mr. Postman|The Marvelettes|612|5fNDP3NTdE69szQHUl4fFr|O
Reach Out I'll Be There|Four Tops|662|0lH6QNIbiJuEjuTbNVMgWj|X
I Can't Help Myself|Four Tops|652|0GiWjFOVWv3mVaNCxkgqlq|X
I Got You (I Feel Good)|James Brown|651|6l3cB7zSUlu7XJuVNkogQS|X
It's a Man's Man's Man's World|James Brown|662|31FovUKIDBHtt95FIuz7G9|X
(Sittin' On) The Dock of the Bay|Otis Redding|681|4Y4Gd3ty8uut6Qw43c7yJc|X
When a Man Loves a Woman|Percy Sledge|661|3K6tkbmIFYSMMcB03BCCSz|X
Soul Man|Sam & Dave|672|6tOKuOoCzWjgwleWyXyU9m|X
Be My Baby|The Ronettes|632|4omQXEF9TDkGr9XKB67vwD|O
Da Doo Ron Ron|The Crystals|632|3HKtTr7nmJrHm5RdbaBnk5|O
The House of the Rising Sun|The Animals|641|5UZ7gcRf05itEkczuESp0J|R
You Really Got Me|The Kinks|641|6tZdL3Zp8JgrfDbsSeSV1S|R
Sunny Afternoon|The Kinks|662|1twt3OPj2uISFYfwTmOt6w|R
Waterloo Sunset|The Kinks|672|7DwkRJXlpCALe91KVZlvTP|R
My Generation|The Who|651|1VAbbaXSMp1p2qdpDUMFKf|R
Pinball Wizard|The Who|692|4HAQl7bULlGOL73lOaGWit|R
Wild Thing|The Troggs|662|01lZlV0coZWuhzZpFQZ43u|R
Somebody to Love|Jefferson Airplane|672|7ah3r7KNmXdNgwcXRd95FD|R
White Rabbit|Jefferson Airplane|672|4jSay4yqn2x0VQJJCElKQA|R
Light My Fire|The Doors|671|2m7fe9OUz2crxQyLCZBBDS|R
Hello, I Love You|The Doors|682|4dmOKl6aYjArPhR0RBSaxU|R
Purple Haze|The Jimi Hendrix Experience|671|0wJoRiX5K5BxlqZTolB2LD|R
All Along the Watchtower|The Jimi Hendrix Experience|682|4TiiwBHCLf7wANFqmTzjUS|R
Born to Be Wild|Steppenwolf|681|63OFKbMaZSDZ4wtesuuq6f|R
Sunshine of Your Love|Cream|672|5y4761pjcksXs1hNsCmc4n|R
A Whiter Shade of Pale|Procol Harum|671|4B46NhHX7TtyBOkrOHSaYP|O
Nights in White Satin|The Moody Blues|672|5w1ingzqrsJka9nlnEFB64|O
San Francisco|Scott McKenzie|671|66ujRcQB3xjilVohGyvTKM|O
California Dreamin'|The Mamas & The Papas|651|63rva3TBizr6x1Yp5uwKfD|O
Monday, Monday|The Mamas & The Papas|662|2VKe3Xzs8sMVc8o2hIgjpR|O
I'm a Believer|The Monkees|661|0WdUGCI8fxbWQFuNWxefyC|RO
Daydream Believer|The Monkees|672|0pSKGTCkvVzrQ5koBlVXdF|RO
Happy Together|The Turtles|671|1ZBY8XeuUKm2uAnFY9zYqq|O
Brown Eyed Girl|Van Morrison|671|3yrSvpt2l1xhsV9Em88Pul|O
Strangers in the Night|Frank Sinatra|661|0lFa325XBcn4myf9p519xv|X
My Way|Frank Sinatra|691|6XxspRs2kz7e7ymf5qwQdq|X
What a Wonderful World|Louis Armstrong|671|3RpEbZ4Kn9BuMUcGP7uMZc|X
Hello, Dolly!|Louis Armstrong|642|1CxGBl2lt4wm5Rc6wp6Ofp|X
Ring of Fire|Johnny Cash|631|5rDkA2TFOImbiVenmnE9r4|X
Son of a Preacher Man|Dusty Springfield|682|1IYeYU3r8CkP9ECrhdX9en|O
Downtown|Petula Clark|642|1MNKuAtI8XmpUBeEeqE7GM|O
It's Not Unusual|Tom Jones|651|1xkHuaybKqCUlDtuwyqkC3|O
Delilah|Tom Jones|681|5R8NVzNyyGM2b5YISdNXQT|O
Proud Mary|Creedence Clearwater Revival|691|6pxWv6GV35VGmcPf5dh6CH|R
Bad Moon Rising|Creedence Clearwater Revival|691|5N2zjj2H4CynAyRDZhbGJF|R
Fortunate Son|Creedence Clearwater Revival|691|6HPL4ntDOnsdc1jtnX8XMJ|R
Space Oddity|David Bowie|691|0JomR2dZMCkgOPlA7xOWZc|RO
Whole Lotta Love|Led Zeppelin|691|4TMMSNh2ZJTASauqtmiMqy|R
Je t'aime… moi non plus|Jane Birkin & Serge Gainsbourg|691||O
Venus|Shocking Blue|692|6SUtd1OKZ18gqIYU5PovPK|O
In the Year 2525|Zager & Evans|692|0Iw8a5i86U9gy3WVmOlG1X|O
Sugar, Sugar|The Archies|691|1YRh8EQ6f06MOe6T3g3ybO|O
Build Me Up Buttercup|The Foundations|681|6DFLiIL58Vwj6wmuoirqIV|O
Crimson and Clover|Tommy James & The Shondells|683|0ufYWTo7TDAV2wBDXD9eG3|O
Time of the Season|The Zombies|682|3vMfr8H7hGbOLoddLdCQU4|R
She's Not There|The Zombies|643|63MlyL1ZapDjgdblbVZkBI|R
I Wanna Be Your Dog|The Stooges|693|672N8DGGTOLCOgWe0koX5g|R
Sunday Morning|The Velvet Underground|663|6EZuirxmPO4Iw4EryQ401Q|R
Israelites|Desmond Dekker|683|4ZKhLijyTpwYXkLdLMEQAu|X
96 Tears|? and the Mysterians|663|4PEeZ2U4UfP2Jo8EtIOjus|R
Louie Louie|The Kingsmen|632|5xmwWhTaqXQcICOWrXJCJz|R
Apache|The Shadows|602|3XrxHFbgxErSrhb3jNxirT|R
Misirlou|Dick Dale|622|3OnCnEWgy79xR5pr2kv4TX|R
Green Onions|Booker T. & The M.G.'s|622|5sFnaarx6A6Le18ST3xhkZ|X
Hit the Road Jack|Ray Charles|611|5dUMh0ugelpKfoFp3qChuK|X
Georgia on My Mind|Ray Charles|602|6yMGxqKj0218mFR5KqsMRq|X
At Last|Etta James|602|2R27TNZEO6RMoNd8Y6jUKa|X
Crazy|Patsy Cline|612|5UIq2zbapMbSU7Z2SEq8j0|X
Runaway|Del Shannon|612|45Szkclj1lt4ubm7RFK68t|O
The Loco-Motion|Little Eva|622|2RVK1OjEL0yKSEUHRXGB5f|O
The Girl from Ipanema|Stan Getz & Astrud Gilberto|641|4qGfJb2KByjvzrwo8HNibg|X
Feeling Good|Nina Simone|651|12LXz2HixipVtmGYJegsUB|X
Sinnerman|Nina Simone|653|1DwKrEFDwz0o2vGaaHqxd3|X
Non, je ne regrette rien|Édith Piaf|601|1okOtggpNfp0rHm9RNJFfK|X
Spirit in the Sky|Norman Greenbaum|692|0jvN7eQJJt4nxQzgQfZ1SP|R
Massachusetts|Bee Gees|671|5cvYiQDOvSK2TGPQhnntqb|O
Those Were the Days|Mary Hopkin|682|2GApuVZIxiVO4uGrCeu8gN|O
Marmor, Stein und Eisen bricht|Drafi Deutscher|651d|70gS6bjAjFc96IIunuRj1c|Sk
Zwei kleine Italiener|Conny Froboess|621d|5GGEhzd2zL42JTh2OGN6d5|S
Junge, komm bald wieder|Freddy Quinn|621d|0eIi3hOZVjqoRiQ76V8eix|S
Siebzehn Jahr, blondes Haar|Udo Jürgens|651d|6RTEzkbTQCivNPX5ShoJVv|S
Merci, Chérie|Udo Jürgens|661d|76F9Vq9AZjeqx6015lcZ3D|S
Schuld war nur der Bossa Nova|Manuela|631d|1p4ceY0xdXluHnqhUxIGd6|S
Ich will 'nen Cowboy als Mann|Gitte|631d|2YAgCdbBKapBpOrm90iXmF|S
Seemann|Lolita|602d|5xjIHUEVWHov1hHAQha4qc|S
Für mich soll's rote Rosen regnen|Hildegard Knef|682d|276sgacKaQmXJYT8LMi4pR|S
Mit 17 hat man noch Träume|Peggy March|652d|4R15fat4ILox5fV6F63ic0|S
Liebeskummer lohnt sich nicht|Siw Malmkvist|641d|5wfSJoeeGeyovIOYHyqi2O|S
Heißer Sand|Mina|622d|6GMOjvzXIRmrmuXWi1RsEx|S
Mama|Heintje|671d|3lNWjXZxy5sbvJAheGIbZF|S
Weine nicht, kleine Eva|Die Flippers|692d|1Zr47fLpobScMEhMxMuVnb|S
Monja|Roland W.|673d||S
Ganz in Weiß|Roy Black|651d|6SB5vF3hVv89YhBIfSE5RW|S
Das Mädchen Carina|Roy Black|682d|3lr9IYIhu90YYJKuqBC6f3|S
Dein schönstes Geschenk|Roy Black|692d|1fx8Zs277kU1bxTUFlHBWi|S
Du bist nicht allein|Roy Black|652d|3UlYiBQCiQgVtKNIzROPwV|S
Speedy Gonzales|Rex Gildo|622d|5qo72MaRTW9FKy6a2GIGRJ|S
Mendocino|Michael Holm|691d|5KCissLwDtwLDkpDXj0Atc|S
Geh nicht vorbei|Christian Anders|692d||S
Es geht eine Träne auf Reisen|Adamo|681d||S
Wärst du doch in Düsseldorf geblieben|Dorthe|681d|4Im22oLBjv4o0EnYkZ32jS|S
Er steht im Tor|Wencke Myhre|692d|4D2C5udP48i0INlqpTGixb|S
Beiß nicht gleich in jeden Apfel|Wencke Myhre|662d|2TFGrCMgoB4yYIhvrItdnL|S
Zuckerpuppe|Bill Ramsey|611d|4dinE9mcIvVxhhwME7vb91|S
Pigalle|Bill Ramsey|612d|37nzER7AvVcy6gKxGTTRWv|S
Ohne Krimi geht die Mimi nie ins Bett|Bill Ramsey|621d|5Pvln2ewIbCSm2wAfK9aca|S
Der Mann im Mond|Gus Backus|612d|1ybcLXN9QVG3tY34G2BqdU|S
Da sprach der alte Häuptling der Indianer|Gus Backus|602d|6aHIdMN1eIUIyOKlY9iWfP|S
Moonlight|Ted Herold|603d||S
Weiße Rosen aus Athen|Nana Mouskouri|611d|2NYgVXMmu9gcyEaHcdqMpm|S
Ein Schiff wird kommen|Lale Andersen|601d|4jllSZTfLEJDqvwYv6Crrk|S
Ramona|Blue Diamonds|602d|3HT3IvFpayGrBBLH8P10bU|S
Itsy Bitsy Teenie Weenie Honolulu-Strand-Bikini|Club Honolulu|601d||S
Kalkutta liegt am Ganges|Vico Torriani|602d|48INUwtB6nkPSQY8vLuE4j|S
Der letzte Walzer|Peter Alexander|672d|0FFzKA1c76b0KeniRH86OX|S
Schwarze Rose, Rosemarie|Peter Kraus|612d|4n6915N6sg936ivNmxJZUH|S
Sweety|Peter Kraus|622d|0QdFkNEm7UvPltWRED82Dc|S
Schwimmen lernt man im See|Manuela|632d|0JLFeIKRDzMD7jQiiR8lXD|S
Ich geh' noch zur Schule|Manuela|632d|6rk9wcfwShaE3OGuvbUJQ3|S
Schöner fremder Mann|Connie Francis|611d|3nuU9RcU1PvwPR3Vx1wcsk|S
Die Liebe ist ein seltsames Spiel|Connie Francis|601d|2tHgeYJS3n8owmzuhdb0Bv|S
Paradiso|Connie Francis|622d|3ce6hqYIHaz9F4r2j3GVzY|S
Wenn ich ein Junge wär|Rita Pavone|631d|2LMNIWeBNqlFw5Y6PXaCRD|S
Ich will keine Schokolade|Trude Herr|601d|48N0qA4BX71bCNFTRq1CbG|S
Babysitter-Boogie|Ralf Bendix|612d|03mde5afxXRPwTENo614NN|S
Santo Domingo|Wanda Jackson|652d||S
Rote Lippen soll man küssen|Cliff Richard|631d||S
Oh My Darling Caroline|Ronny|643d|7CbCLHNK5e2IVjLwtZFoik|S
Immer wieder geht die Sonne auf|Udo Jürgens|671d|4NE71zloHC3tV0YZAo1HXr|S
Anuschka|Udo Jürgens|692d|1qWXpeHe1qN2BMgFNRuf1W|S
Es wird Nacht, Señorita|Udo Jürgens|682d|6OgVshme1Z2VMkfAFDC34J|S
Hinter den Kulissen von Paris|Mireille Mathieu|692d|4ekXDP2ezy52XNnlPxevjI|S
Ich sprenge alle Ketten|Ricky Shayne|672d||S
Cinderella Baby|Drafi Deutscher|642d|2ZIuoecgzGGVNJoeC57YVZ|S
Shake Hands|Drafi Deutscher|642d|6PL0iUWVFhKmFmtchZCGAA|S
Er ist wieder da|Marion Maerz|652d||S
Heißer Sand und ein verlorenes Land|Connie Francis|623d||S
Memories of Heidelberg|Peggy March|672d|5wRvrooISLxBAhcItGwhAf|S
Romeo und Julia|Peggy March|672d||S
Hey Joe|The Jimi Hendrix Experience|661|0NWPxcsf5vdjdiFUI8NgkP|R
Voodoo Child (Slight Return)|The Jimi Hendrix Experience|682|5vmz0fVYJxBDH5seeeGBZ2|R
Break On Through|The Doors|671||R
Tanze mit mir in den Morgen|Gerhard Wendland|612d|4FxMgmacxBKE6vXI38jHBl|S
La Paloma|Freddy Quinn|612d|7GdJafDuByQLkquEoAUOt3|S
Vergangen, vergessen, vorüber|Freddy Quinn|643d|60LJxogcn6F8prQYIe3iJb|S
Sauerkraut-Polka|Gus Backus|613d|5YRR2umP17onHiPNbQ0ESI|S
Martin|Mireille Mathieu|693d|60hbEnhVKKrdIunZ0DF7f1|S
Heute so, morgen so|Roberto Blanco|693d|3sp6vWQYBa8bBoHjtgxzto|S
Sag mir, wo die Blumen sind|Marlene Dietrich|622d|6Fhnh8rmzLcfpOmq7xa0Qr|S
You Never Can Tell|Chuck Berry|641|4uo1LSo78tJBBMzZpLN51B|R
L-O-V-E|Nat King Cole|641|3nMRf36RiqZ3oYU2EhUa8Y|X`,
70:`Let It Be|The Beatles|701|6B6XWItjZHJQldUbzZCdNy|RO
Imagine|John Lennon|711|7pKfPomDEeI4TPT6EOYjn9|O
Bridge over Troubled Water|Simon & Garfunkel|701|6l8EbYRtQMgKOyc1gcDHF9|X
My Sweet Lord|George Harrison|701|6u9pmFX8oAmaUyQ6k8gEkw|O
Live and Let Die|Wings|731|6AbaUu4XtHu7pGkPE94Tat|O
Band on the Run|Wings|732|6djzu1fjD4TwXuaYDDFEuF|O
Paranoid|Black Sabbath|701|1jzDzZWeSDBg5fhNc3tczV|R
Iron Man|Black Sabbath|702|0TI8TP4FitVPoEHPTySx48|R
All Right Now|Free|701|6a2B8RNzK6uT03NfmZhfwR|R
Black Night|Deep Purple|702|46VaDtbrBj929FWnUdTQV0|R
Smoke on the Water|Deep Purple|721|5SAUIWdZ04OxYfJFDchC7S|R
Stairway to Heaven|Led Zeppelin|711|7rltssh7c2cx6ztmftjiZ2|R
Immigrant Song|Led Zeppelin|702|79UiJ3Zbtv8tOcTFosyD8Z|R
Kashmir|Led Zeppelin|752|6Vjk8MNXpQpi0F4BefdTyq|R
Layla|Derek and the Dominos|701|0h7lem3jmeZbW7wa0q9k16|R
Your Song|Elton John|701|7gCeodIXjhCLDWC5H1LOmT|O
Rocket Man|Elton John|721|3gdewACMIVMEWVbyb8O9sY|O
Riders on the Storm|The Doors|711|7HHqR9QNwUU2TIZerV6EzB|R
Brown Sugar|The Rolling Stones|711|34K7nU8EWQIRI93RfqhdRJ|R
Angie|The Rolling Stones|731|1GcVa4jFySlun4jLSuMhiq|R
Miss You|The Rolling Stones|782|4TXvJz4TmRI9Bzy4VWNUjl|R
What's Going On|Marvin Gaye|711|1uVGrSONttgpP3vQUg5A6G|X
Let's Get It On|Marvin Gaye|731|5yr8pi3uCjTYOnTqstBBdm|X
Superstition|Stevie Wonder|721|394kKjQxeLZP6VlytQSkhm|X
Sir Duke|Stevie Wonder|762|0q0LwhDazCVXVRECOtGTsG|X
ABC|The Jackson 5|701|6D8kc7RO0rqBLSo2YPflJ5|O
War|Edwin Starr|702|0ocIbfwiWKY2Gprs99a6HT|X
Theme from Shaft|Isaac Hayes|712|4SqU59P14wkwtFE2tMZvtG|X
Lean on Me|Bill Withers|721|5zCJvrT3C7cIfHsR5iG95l|X
Ain't No Sunshine|Bill Withers|711|1k1Bqnv2R0uJXQN4u6LKYt|X
Lovely Day|Bill Withers|771|0ACACkoHUwgfgY5CxVIL4N|X
Let's Stay Together|Al Green|711|7Ju7qPVxsEzlV5EAKiC5AV|X
Papa Was a Rollin' Stone|The Temptations|722|31NAADgOqGlBU70Xg1bdwQ|X
Me and Bobby McGee|Janis Joplin|711|1IqFh00G2kvvMm8pRMpehA|R
Maggie May|Rod Stewart|711|7hBTWJwdCkZt7IjUsENqmv|RO
Sailing|Rod Stewart|751|1S9ZMuFYoqBWt3OoFODNCm|RO
Da Ya Think I'm Sexy?|Rod Stewart|781|25IGDfUsxjb4ofO7GC6KtL|RO
American Pie|Don McLean|711|4p9haCTdqBPHuWttwikAiw|O
Take Me Home, Country Roads|John Denver|711|1QbOvACeYanja5pbnJbAmk|X
Heart of Gold|Neil Young|721|6KNRcucLEEVwZ4lRZPI55n|R
A Horse with No Name|America|711|13rE1u95nw6RV5l6yU6Xb5|O
Without You|Harry Nilsson|712|0u77KSQe5i0TF7WKakTyC7|O
You're So Vain|Carly Simon|721|3q4m7G7WeWKdx5dhIgYKRR|O
Killing Me Softly with His Song|Roberta Flack|731|3gsCAGsWr6pUm1Vy7CPPob|O
Jolene|Dolly Parton|731|2SpEHTbUuebeLkgs9QB7Ue|X
Starman|David Bowie|721|5xTOdHx9HY3mpnmcaiO3BI|RO
Life on Mars?|David Bowie|711|6a7NJa9Yxftb5pyZxzegoz|RO
Heroes|David Bowie|771|4HYQJL9KXFeyiD6klQ5qrt|RO
Get It On|T. Rex|711|0LoQuiekvzqx7n8flgEKzF|R
20th Century Boy|T. Rex|732|1y5LL9dpLXbCXNKKqw5wCJ|R
Ballroom Blitz|Sweet|731|3Pu3IChaAoa5EjgUBv5F6x|R
Fox on the Run|Sweet|742|6CHnwA6P1uaF13TwtcQ6GG|R
School's Out|Alice Cooper|721|6pPz20RDulTS3NSqim0YPl|R
Walk on the Wild Side|Lou Reed|721|3V0dGluD6yXFk3gfAKzDEF|R
Perfect Day|Lou Reed|722|2Wvk7kh9ogVEeRFtYLbYNi|R
Money|Pink Floyd|731|0vFOzaXqZHahrZp6enQwQb|R
Wish You Were Here|Pink Floyd|751|1HzDhHApjdjXPLHF6GGYhu|R
Another Brick in the Wall, Pt. 2|Pink Floyd|791|09BINxFxiDeywjfC39nRFi|R
Tubular Bells|Mike Oldfield|732|6YLCtOXTET52sxbzyV8OGX|O
Waterloo|ABBA|741|2vMQmBmcmFsdLQQgXl3PtE|O
Mamma Mia|ABBA|751|1gicTziGenRQeCnR063Lsn|O
Dancing Queen|ABBA|761|4vSuothg7NLVAeKNY3oSw4|O
Sweet Home Alabama|Lynyrd Skynyrd|741|7IInCJ17PSGfmRgz56cOiZ|R
Free Bird|Lynyrd Skynyrd|732|4qsAYBCJnu2OkTKUVbbOF1|R
No Woman, No Cry|Bob Marley & The Wailers|741|3PQLYVskjUeRmRIfECsL0X|X
Jamming|Bob Marley & The Wailers|772|7MgCIfmKQiTQeP4FJRa1ud|X
Is This Love|Bob Marley & The Wailers|781|6JRLFiX9NJSoRRKxowlBYr|X
Kung Fu Fighting|Carl Douglas|741|2HlwWGEMa4dYcbyZziwwDB|O
Rock Your Baby|George McCrae|742|5iq8rFkQ1wMR6GBBLJh8CD|O
Bohemian Rhapsody|Queen|751|3z8h0TU7ReDPLIbEnYhWZb|RO
We Will Rock You|Queen|771|4pbJqGIASGPr0ZpGpnWkDn|RO
Don't Stop Me Now|Queen|781|0DrDcqWpokMlhKYJSwoT4B|RO
Dream On|Aerosmith|732|2xsrTu2UGRRVhN5Rqwv8s5|R
Walk This Way|Aerosmith|751|4oJrYf7tVYkQr4GYek2APm|R
Born to Run|Bruce Springsteen|751|5tkakHCvkulJyYKPovD3q7|R
Lady Marmalade|Labelle|742|5D24mVHltrDuUEDEtUapSG|O
That's the Way (I Like It)|KC & The Sunshine Band|751|0RQTbMBgSq7xgdZSHFZg4R|OD
Fly, Robin, Fly|Silver Convention|752|0UCwWh5IS4Iswh9H9v4cTY|OD
Love to Love You Baby|Donna Summer|752|6Szw3sQC5Zssr15AJsUY9J|OD
I Feel Love|Donna Summer|771|1vCBk33l9HaWp5FOnhSGxk|OD
Hot Stuff|Donna Summer|791|3a1Y3KQlBpgwHfvk7psrEH|OD
Daddy Cool|Boney M.|761|1FQXmINtstXvlvU457wGPO|OD
Rasputin|Boney M.|781|5jkFvD4UJrmdoezzT1FRoP|OD
Rivers of Babylon|Boney M.|781|1aYURvcgVQoCZk8KmnnleG|OD
Hotel California|Eagles|761|1rh232CwAy3EDEWFJkwH88|R
Take It Easy|Eagles|722||R
More Than a Feeling|Boston|761|5ATzMMI2HDH2pC9JwNb4Xr|R
(Don't Fear) The Reaper|Blue Öyster Cult|762|3qDhpYyyKBqIKQ2IGXSa2P|R
Blitzkrieg Bop|Ramones|762|68YFOeWusWCFxK4TSYZZBU|R
Anarchy in the U.K.|Sex Pistols|762|3LoDeIbiR12sAznmpNEmKA|R
God Save the Queen|Sex Pistols|771|6ui6l3ZNvlrGQZArwo8195|R
London Calling|The Clash|791|124Y9LPRCAz3q2OP0iCvcJ|R
Go Your Own Way|Fleetwood Mac|761|15rjQH7nTcTomKwfVMd4xl|RO
Dreams|Fleetwood Mac|771|1lbXEepatjRVjoG8pZMtdp|RO
If You Leave Me Now|Chicago|761|0InVkmRmU6qQwa9vlpgdvh|O
Stayin' Alive|Bee Gees|771|2xSXw1EqGSAKc1e4TPaQvV|O
How Deep Is Your Love|Bee Gees|771|0qp2BkreL7bxaFdc25VihQ|O
Baker Street|Gerry Rafferty|781|3V07f70cRjUDg4KqDzHhFg|O
Psycho Killer|Talking Heads|772|449DFUJKZlzSO684XlVjEn|R
Ça plane pour moi|Plastic Bertrand|771|7bx4zW72qdZKBb8p6g80jb|O
Oxygène, Pt. 4|Jean-Michel Jarre|762|2t9r7v0StZZraI1l6wgTgw|OD
I Will Survive|Gloria Gaynor|781|6g0cpYD7gmMHKrqYhPZ6Qq|OD
Le Freak|Chic|781|7z3aH1QV2zwMKXxShBNOGe|OD
Good Times|Chic|792|0PQFPcSK1gnBGlbV4CZCG0|OD
September|Earth, Wind & Fire|781|2grjqo0Frpf2okIBiifQKs|O
Boogie Wonderland|Earth, Wind & Fire|791|4ajidAmCJf5ZexZ6DBzgB6|O
Y.M.C.A.|Village People|781|4YOJFyjqh8eAcbKFfv88mV|OD
We Are Family|Sister Sledge|791|6eyoYXRYgeORW4aLyHCyYP|OD
Rapper's Delight|The Sugarhill Gang|791|7sZDbHZiuHEzS00vzCuhqS|H
Heart of Glass|Blondie|781|7cN7xAu99M9c2yE1vrBtPF|RO
Roxanne|The Police|781|6SsGA6ADDgktpXvZpANhsA|R
Message in a Bottle|The Police|791|1oYYd2gnWZYrt89EBXdFiO|R
Sultans of Swing|Dire Straits|781|6cr6UDpkjEaMQ80OjWqEBQ|R
Wuthering Heights|Kate Bush|781|2VyjK8wf0S6J8FgAgoqOkw|O
Hit Me with Your Rhythm Stick|Ian Dury & The Blockheads|783|2AixJnPYZY3oaiWKS4YvAi|R
Transmission|Joy Division|793|2lJg6zFgMq5lXWHK6SAyuc|R
Highway to Hell|AC/DC|791|2zYzyRzz6pRmhPzyfMEC8s|R
Whole Lotta Rosie|AC/DC|772|4wYq5wugZDzQiMZQYG4wVB|R
It's a Long Way to the Top|AC/DC|752|7nemcVsXVFZF01iqpIIo2Y|R
I Was Made for Lovin' You|KISS|791|07q0QVgO56EorrSGHC48y3|R
Rock and Roll All Nite|KISS|751|6KTv0Z8BmVqM7DPxbGzpVC|R
Video Killed the Radio Star|The Buggles|791|6t1FIJlZWTQfIZhsGjaulM|O
Cars|Gary Numan|792|4QQEzkxcONBthDLfzqIh9S|OD
Boys Don't Cry|The Cure|791|1QFh8OH1e78dGd3VyJZCAC|R
Don't Stop 'Til You Get Enough|Michael Jackson|791|1883SZ1i4AIgtCFQ1KaK8t|O
Ring My Bell|Anita Ward|792|7GK2KVYH8FrTC9zehmjVMd|OD
My Sharona|The Knack|791|2O0FPXBQbWBoHg6SwQC115|R
Moskau|Dschinghis Khan|791d|31wVu1EYhWOFCECXTqLWQ4|SP
Autobahn|Kraftwerk|742d|7e2ExzCUgjOntmlZCTDSWk|D
Das Model|Kraftwerk|781d|5xf5uP70cZB1YPHS52IMex|D
Die Roboter|Kraftwerk|783d|2nFl4YObN6DwQFytwshCZt|D
Griechischer Wein|Udo Jürgens|741d|2f8Hc0w7BpDtzwoa6BHKec|SPk
Aber bitte mit Sahne|Udo Jürgens|761d|2Onp2y3pd6wq3ZeA1GBJhl|Sk
Mit 66 Jahren|Udo Jürgens|771d|4RiogG8UEMWcjhpUtiaWpQ|S
Er gehört zu mir|Marianne Rosenberg|751d|5SDYaTsCvhigaYbNHBDBxj|Sk
Marleen|Marianne Rosenberg|762d|7Mpqj27GvRZewGoQghS5aQ|S
Ein Bett im Kornfeld|Jürgen Drews|761d|7DfHmCnSLftVHPvtFPFsmA|SPk
Du|Peter Maffay|701d|6fFshpRdAV1MHSpzXP3Yyk|SR
Über sieben Brücken musst du gehn|Karat|782d|6lhzUwb3Ggfi1tPR3YoIh6|R
Am Fenster|City|772d|4GM8GVdqnYktUX83qfC08r|R
Alt wie ein Baum|Puhdys|762d|05MArDzHlmGFezNMU2BR3S|R
Geh zu ihr|Puhdys|733d|66wn16UqjDHHzUlBy0l69L|R
Andrea Doria|Udo Lindenberg|732d||R
Schön ist es auf der Welt zu sein|Roy Black & Anita|711d|4rC8PZ7ISEUecMSd5OWeiP|S
Fiesta Mexicana|Rex Gildo|721d|5p5M2KjC4TrBBfiNoOemoM|S
Eine neue Liebe ist wie ein neues Leben|Jürgen Marcus|721d|7434muBWUxFLseV159qEMb|S
Theo, wir fahr'n nach Lodz|Vicky Leandros|741d|2ET2ItOfPV7mYmdtXovhjB|SP
Michaela|Bata Illic|722d|2yvm5QDnxQ6ST3Qp4spW90|S
Im Wagen vor mir|Henry Valentino & Uschi|771d|7HoxT9U7mrB3Xoy43HqOoQ|S
Kreuzberger Nächte|Gebrüder Blattschuss|781d||S
Du hast den Farbfilm vergessen|Nina Hagen & Automobil|741d|5x9YbePfdkPcY6HDT6cjlv|X
TV-Glotzer|Nina Hagen Band|783d||R
Keine Macht für Niemand|Ton Steine Scherben|723d|2yw6quFRAzoigN89yf6q6x|R
Anita|Costa Cordalis|761d|0ObItSI2K1SP6uJPdHSyb9|S
Wann wird's mal wieder richtig Sommer|Rudi Carrell|751d|2JHRPXa7cVtsRjMb30a9KE|S
Der letzte Sirtaki|Rex Gildo|752d||S
Marie, der letzte Tanz ist nur für dich|Rex Gildo|743d|1HoxtqhNHNx2mO6LNQchSV|S
Du kannst nicht immer 17 sein|Chris Roberts|741d|5jch2JPUtTE8lLmbLvNhBj|S
Ich bin verliebt in die Liebe|Chris Roberts|702d|6EuVkSdWQ8LQWF3aRd37v4|S
Hab' ich dir heute schon gesagt, dass ich dich liebe|Chris Roberts|712d||S
Ein Festival der Liebe|Jürgen Marcus|731d|0Zwka05C2K3JEh3pPPZ426|S
Schmetterlinge können nicht weinen|Jürgen Marcus|732d|0KHmtAOfnbQm1RCHbKN3bH|S
Ein Lied zieht hinaus in die Welt|Jürgen Marcus|752d|2REjqGYZfkTq2HBIDSO2ql|S
Tränen lügen nicht|Michael Holm|741d|1BIkUo6Mkytmh6leTiwSP2|S
Barfuß im Regen|Michael Holm|702d|1XaE9uAmLObhCszXkkoIcm|S
Es fährt ein Zug nach Nirgendwo|Christian Anders|721d||S
Der Junge mit der Mundharmonika|Bernd Clüver|731d||S
Der kleine Prinz|Bernd Clüver|732d||S
Immer wieder sonntags|Cindy & Bert|731d||S
Spaniens Gitarren|Cindy & Bert|732d||S
Das schöne Mädchen von Seite eins|Howard Carpendale|701d||S
Ti amo|Howard Carpendale|771d|0kaVDLSCeDSD7UT6znLKUL|S
Nachts, wenn alles schläft|Howard Carpendale|792d|4AG4MNl8EvTuMrtQytacPc|S
Deine Spuren im Sand|Howard Carpendale|751d|5pEIbe2zl5wqbyjWUiXAdb|S
Da nahm er seine Gitarre|Howard Carpendale|742d|4CK6xALs9djbeyKdNO6sCb|S
Oh, wann kommst du?|Daliah Lavi|701d|1ZZ9Ddvx1OgwvhxS3SNMXa|S
Willst du mit mir gehn|Daliah Lavi|711d||S
Jerusalem|Daliah Lavi|702d||S
Wunder gibt es immer wieder|Katja Ebstein|701d|68pun2nSn33MONTnLYKgpm|S
Der Stern von Mykonos|Katja Ebstein|732d|3XbflHtkqldRUUFPSuXrUe|S
Arizona Man|Mary Roos|702d|6BnkqqVc418MLbJDg3BzqD|S
Am Tag, als Conny Kramer starb|Juliane Werding|721d|0ToQQP9EnuP5zYzHl0OCYa|S
Wenn du denkst, du denkst, dann denkst du nur, du denkst|Juliane Werding|751d|0pcQ8KPT4QgcQH5N4B7gch|S
Hey Boss, ich brauch' mehr Geld|Gunter Gabriel|741d|0Wy7taedsWIAx1N93N5xZm|S
Ich möcht' so gern Dave Dudley hör'n|Truck Stop|772d|5kYvA6RbJtKA2Huw5kWn7h|S
Schöne Maid|Tony Marshall|711d|2izcgHVUUl6tWXCjx2XivM|S
Blau blüht der Enzian|Heino|721d|17sbyS4KnaTmVoDOhY94qN|S
Die schwarze Barbara|Heino|752d|52TDPUWFJz1ZUldPdgGKHW|S
Er hat ein knallrotes Gummiboot|Wencke Myhre|701d|5YqoQFeMjvFsdeLdp3F3JV|S
Guten Morgen, Sonnenschein|Nana Mouskouri|771d|5lpXFKgD6PeT6endUq5EX9|S
Die kleine Kneipe|Peter Alexander|761d|7lkm69lMX7sGuxhrncPMTW|S
Hier ist ein Mensch|Peter Alexander|702d|3YMP8vhlwC4mU7xqu63yRa|S
Feierabend|Peter Alexander|772d|0CI0ZaZpeq7Rpp2A9YtZd4|S
Ich liebe das Leben|Vicky Leandros|751d|3c12xbWbu6Xv3oeoV2upg6|S
Ich hab' die Liebe geseh'n|Vicky Leandros|722d|6VE0HO2evoyQJ8W9eLDLmP|S
Mr. Paul McCartney|Marianne Rosenberg|702d||S
Fremder Mann|Marianne Rosenberg|712d|7vuJuonwuIKzBwFwKWqTWr|S
Ich bin wie du|Marianne Rosenberg|751d|6KCgNBh7XzyC5oVYeWjY7t|S
Goodbye Mama|Ireen Sheer|732d|5NgKsKP7NnlwK651lKn8HL|S
Sieben Fässer Wein|Roland Kaiser|771d|7MsADGY1YXluWXNMw82Fzx|S
Schachmatt|Roland Kaiser|792d|5d1T1UHpwiKQxOG10GjSXP|S
Buenos días, Argentina|Udo Jürgens|782d||S
Ein ehrenwertes Haus|Udo Jürgens|751d|4ikBKCSwrkR7T7aNH7eFxn|S
Ich trink' auf dein Wohl, Marie|Frank Zander|742d|75mC5xExO5wgiii8G0vYMX|S
Oh, Susi|Frank Zander|763d||S
Mein Gott, Walther|Mike Krüger|751d|31hJjkii8JaKGaohvVR8fk|S
So bist du|Peter Maffay|791d||S
Josie|Peter Maffay|752d||S
Butterfly|Danyel Gérard|711d|72rLswhYvQz9LRx3LogMIW|S
Akropolis adieu|Mireille Mathieu|711d|1JMwNg4JAeWnDlZ5dGI3a2|S
La Paloma ade|Mireille Mathieu|732d|3Y5QMzo1EIsc5pfp5iowJ4|S
Schönes Mädchen aus Arcadia|Demis Roussos|732d||S
Carolina, komm|Costa Cordalis|732d|1HljQtfBA97x4BcjQFDuUw|S
Fahrende Musikanten|Nina & Mike|732d|0shwjIlVMLw4tpIyPHWjjV|S
Wir lassen uns das Singen nicht verbieten|Tina York|741d|2PlFfvb9Jvwq1mAevWmLTu|S
Da kommt José der Straßenmusikant|Lena Valaitis|762d||S
Ein Lied kann eine Brücke sein|Joy Fleming|751d|6Qp08qutDlJljM795Wwiyg|S
Ruf Teddybär eins-vier|Jonny Hill|781d|0J7PoFiPavQVvlAahJQAgN|S
Amigo Charly Brown|Benny|762d||S
Mamy Blue|Ricky Shayne|712d||S
Barfuß durch den Sommer|Jürgen Drews|772d|6NrEbwWJPlc4oKvUDEFGoo|S
Drink doch eine met|Bläck Fööss|711d|4z124U5UUgQE9zX5tDxyfU|S
Mama Leone|Bino|781d||S
Tanze Samba mit mir|Tony Holiday|771d|667HVkr7MavlBv2DhzQS3k|S
Rocky|Frank Farian|761d|1KvOQr08NPFBQF9THBCgE8|S
Lieder der Nacht|Marianne Rosenberg|762d|1PYIoXliR0R4EyAshWqQsw|S
Und es war Sommer|Peter Maffay|761d||S
Blue Bayou|Paola|782d||S
Komm unter meine Decke|Gunter Gabriel|752d|62XNc1RRRdX8ZxwNCbipF5|S
Black Dog|Led Zeppelin|711|0D58ERdLBDRgT86BPnH8ps|R
Child in Time|Deep Purple|702|5TrfusgKC1BYic5LaWCoKm|R
Highway Star|Deep Purple|722|4gVTozEmzwAUXpwj3jEetX|R
War Pigs|Black Sabbath|702|0W35nxtHtFlseSojmygEsf|R
Whiskey in the Jar|Thin Lizzy|722|2yjEmzVgkkrT2AtcS28RMC|R
The Boys Are Back in Town|Thin Lizzy|761|4wZo3qs27Mnujn4MsvYfcw|R
Locomotive Breath|Jethro Tull|711|1MdpbVlDkng1LdV9ksSnR3|R
Radar Love|Golden Earring|731|5tU9JM1v72X7oM808Am6Fq|R
Rebel Rebel|David Bowie|741|4HkOtr2kIjiH0K60p2wQtK|RO
Carry On Wayward Son|Kansas|761|2cucJ8NlPyUvwnzFTaV6F1|R
Dust in the Wind|Kansas|771|4E0lSJ6c5unoku9UIZoJSl|R
Cocaine|Eric Clapton|771|2c92VFZu2JBd8k16ExLRAm|R
Tush|ZZ Top|752|4HOMfyuly8595jYxc6ettb|R
Barracuda|Heart|771|6dmiV9JGjv4vGgLwEZTaOI|R
Hold the Line|Toto|781|5UjZo713aHgq7MwXLNvtG5|RO
Cold as Ice|Foreigner|771|1aoabHSs70LAvl34DUyIK1|R
Bat Out of Hell|Meat Loaf|771|0VafPclbphrwh36WraHWws|RO
Paradise by the Dashboard Light|Meat Loaf|772|7mzHEzbsl5iOvBRuXwReZU|RO
Surrender|Cheap Trick|783|669cOBjpY4Y5O98Nmk6139|R
Teenage Kicks|The Undertones|783|6UP5zTAuR4NFc1uZ3MHjvA|R
Born to Lose|The Heartbreakers|773|5y0HV8zn1nj7XGoYqgYTx4|R
Two Tickets to Paradise|Eddie Money|773|5YxEnjsmZ7evSmOFaRuvRt|R
Mit Pfefferminz bin ich dein Prinz|Marius Müller-Westernhagen|781d|61uIub4nS6R2qjmoFX1BWk|R
Johnny Walker|Marius Müller-Westernhagen|781d|4Kv4X85wtmZduCtw4nNFvk|R
Piano Man|Billy Joel|731|78WVLOP9pN0G3gRLFy1rAa|O
Tiny Dancer|Elton John|711|6fKBv1AMKwLbiEghJMOmTM|O
Easy|Commodores|772|2XyOX9rXu6BAH5DXxD8zmu|O
You're the One That I Want|John Travolta & Olivia Newton-John|781||O
Gimme! Gimme! Gimme!|ABBA|791||O
Money, Money, Money|ABBA|761|3oOgLFXPEXbVQLRoBojoH7|O
SOS|ABBA|751|6yZv0Nl6BXABbXoPVpfF5y|O
Sommer in der Stadt|Wolfgang Petry|762d|3IjISGng4cH85ZD2mVO1os|P
Schifoan|Wolfgang Ambros|761d|3p2R6sc2J9ESsqddoWJGoh|OP
Da Hofa|Wolfgang Ambros|712d|6FiBklco7wmrkorFmLKoHX|OP
En unserem Veedel|Bläck Fööss|731d|6qosdrav0LGp9J4xLMFpL7|P
Mer losse d'r Dom en Kölle|Bläck Fööss|731d|4I1tEttGLnFWDo0BAcU9OP|P
Paloma Blanca|George Baker Selection|751|37dPgiT3cY5XFbG3Ldq7zv|S
Das Lied der Schlümpfe|Vader Abraham|771d|0mwDB1nJ18ln9zoO4bkrOt|S
Liebe kann so weh tun|Marianne Rosenberg|763d|0sbZw01dN4WUAYvSdQq9I0|S
Tür an Tür mit Alice|Howard Carpendale|772d|6qN5SVmNKVfaE6nQFTm8P5|S
Du fängst den Wind niemals ein|Howard Carpendale|743d|5zpUMHhSuGRmov5NI9lRO1|S
Diese Welt|Katja Ebstein|712d|6rCUOQlNF8XUUwS7uFlfHe|S
Nur die Liebe läßt uns leben|Mary Roos|722d|12xr7i0uhpSNKvqt18cWVa|S
Ganz Paris ist ein Theater|Mireille Mathieu|713d|5aZW6rUCCP2y6uSV44lOXa|S
An einem Sonntag in Avignon|Mireille Mathieu|702d|3BGffoid7iBI3gru1TDGOU|S
Der Pariser Tango|Mireille Mathieu|712d|4obOqJIKK0ftNzXftTNMZC|S
Ein bißchen Spaß muß sein|Roberto Blanco|721d|5bYpoFFTImibvRIf54KdKq|S
Ich komm zurück nach Amarillo|Roberto Blanco|713d|7bnMfy7aWeyXRIQc8lynNq|S
Beautiful Sunday|Daniel Boone|721|6QaUzBKEGNrzzE2oBoTiP1|S
Einsamkeit hat viele Namen|Christian Anders|742d|6i5ittlj2ws9fEOswhYX2O|S
Wart' auf mich (Du, wenn ich dich verlier')|Michael Holm|753d|3GggKmikxzPKY9XcH9EYjx|S
Nur ein Kuss, Maddalena|Michael Holm|743d|2gT46NitMujTCwYWpwrPNW|S
Desperado|Michael Holm|773d|0LOWf2ERYHHqKseXxPb6f6|S
Das Kartenspiel|Bruce Low|743d|0rSXqAcnn0IJ3gDopXbEJY|S
Noah|Bruce Low|712d|2JyXGVTGdFKemRCL4Dr4vq|S
Feuer|Ireen Sheer|782d|1PSRQjwcbVfPalKVwNdBzA|S`,
80:`Billie Jean|Michael Jackson|821|6vR5u5b8JeRESx5nZaIWx6|O
Beat It|Michael Jackson|821|52xaypL0Kjzk0ngwv3oBPR|O
Thriller|Michael Jackson|821|1A1eQ01CbtSZeyxj6489IS|O
Like a Virgin|Madonna|841|7bSLovcPNYszQ1ENOEPD9D|O
Into the Groove|Madonna|851|3y2Y3Bc6GDxAWAMIpbW7RU|O
Like a Prayer|Madonna|891|0apQVuKL33S64ivuHUQrQ3|O
When Doves Cry|Prince|841|6sby78fghipoXHQLeeZFFH|O
Purple Rain|Prince|841|54X78diSLoUDI3joC2bjMz|O
Kiss|Prince|861|62LJFaYihsdVrrkgUOJC05|O
The Sun Always Shines on T.V.|a-ha|852|3IEmIZUpCtfQnPP7HKhRu7|O
Smalltown Boy|Bronski Beat|842|5vmRQ3zELMLUQPo2FLQ76x|OD
Relax|Frankie Goes to Hollywood|831|4xsD35wFBClEZZlhkfLQUV|O
The Power of Love|Frankie Goes to Hollywood|841|5Xg2gnzzXFxY5KncN5Sw9R|O
Blue Monday|New Order|831|6AGXQKrqDLA787h4VLQ8fD|D
Just Can't Get Enough|Depeche Mode|811|0qi4b1l0eT3jpzeNHeFXDT|OD
People Are People|Depeche Mode|842|4WoKuMjwJXuy9IqX6AH5JE|OD
Personal Jesus|Depeche Mode|891|4UCTgh5jvtqoaMX6MAhUNn|OD
Don't You Want Me|The Human League|811|3BSZeV9jLMasXSSU3qLBzd|OD
Tainted Love|Soft Cell|811|58E1XVmZTODC67YNjneuXM|OD
Sweet Dreams (Are Made of This)|Eurythmics|831|3G2rTy1liW1XG479MhMPXe|OD
There Must Be an Angel|Eurythmics|851||OD
Enola Gay|Orchestral Manoeuvres in the Dark|801|7D7gIZsE5DP8fboN8yliYG|OD
Maid of Orleans|Orchestral Manoeuvres in the Dark|812|5WeMMlylGCVGc0ChHSysJA|OD
Vienna|Ultravox|802|4mynOK4rvoYq8RdiUizQMQ|O
Dancing with Tears in My Eyes|Ultravox|841|38tiblRqfiqVpvOoor7tXe|O
Hungry Like the Wolf|Duran Duran|821|5pIaAkHJ928V2LGCz79FgQ|O
Rio|Duran Duran|822|2SEM1OHX0POc27jbphZEpW|O
True|Spandau Ballet|831|4q2lRiodoQnyFO65watkse|O
Karma Chameleon|Culture Club|831|3XDeeP9wBZzGhIPZmLfEEx|O
Wake Me Up Before You Go-Go|Wham!|841|5GQSzEllHhJkHUgf9ctW28|O
Last Christmas|Wham!|841|78C9Yh6qKvOE5HyTSGA3Fi|O
Careless Whisper|George Michael|841|6KsgCYcZKPcBRDNGhiZWRR|O
Faith|George Michael|871|59eAcAyhYSLi5GKFrgHJzG|O
Girls Just Want to Have Fun|Cyndi Lauper|831|2zjt2hHBbiv5SuxYg8Z7eP|O
Time After Time|Cyndi Lauper|831|1Jj6MF0xDOMA3Ut2Z368Bx|O
What's Love Got to Do with It|Tina Turner|841|4kOfxxnW1ukZdsNbCKY9br|O
The Best|Tina Turner|891|4OeFQtRyT7vsLnRTv7t8YT|O
I Wanna Dance with Somebody|Whitney Houston|871|2tUBqZG2AbRi7Q0BIrVrEj|O
How Will I Know|Whitney Houston|851|7mMWGhaIiDmbsGaAAcmwGm|O
Livin' on a Prayer|Bon Jovi|861|37ZJ0p5Jm13JPevGcx4SkF|R
You Give Love a Bad Name|Bon Jovi|861|0rmGAIH9LNJewFw7nKzZnc|R
The Final Countdown|Europe|861|498SE5YbgSuUgXKKe7BaA5|R
Eye of the Tiger|Survivor|821|28P5HAF0Kll9Xd9dX4qw7A|R
Africa|Toto|821|4POsy1rEON6leL8oUPNL35|RO
Rosanna|Toto|821|7LqFCACFKlkhwqI2qsFdJe|RO
Don't Stop Believin'|Journey|811|10rkwmPuURWRWe4gc7fcMV|R
Every Breath You Take|The Police|831|5fTGZbWKEI0PHOpZVcyS68|R
Every Little Thing She Does Is Magic|The Police|812|0wA7S9337Ft6ZRbUkseDiT|R
Money for Nothing|Dire Straits|851|4bO6DljpuAeQh6HS20i0I5|R
Walk of Life|Dire Straits|851|6HMFtoMvv6n6Q2eOyPFyne|R
In the Air Tonight|Phil Collins|811|18AXbzPzBS8Y3AkgSxzJPb|O
Another Day in Paradise|Phil Collins|891|1NCuYqMc8hKMb4cpNTcJbD|O
Land of Confusion|Genesis|861|37T5HmPt4Qi9JHpcy7j1uU|RO
Sledgehammer|Peter Gabriel|861|029NqmIySn1kOY305AAhxT|R
Running Up That Hill|Kate Bush|851|1TOme860eWLYhQCkSPpXmE|O
Babooshka|Kate Bush|802|5ATOXWRIyeSkYGeRyqu25w|O
With or Without You|U2|871|6FlSRjNfbyHoZZGfsMwItH|R
Sunday Bloody Sunday|U2|831|3eLezNzpNAyecdITVZ4XcA|R
Pride (In the Name of Love)|U2|841|65E62rOSbm7SZbAMYjNTJq|R
Should I Stay or Should I Go|The Clash|821|5cFWZCQBLJc9fd5Dylxqsc|R
Rock the Casbah|The Clash|822|0EjDuZzd5paDO9TUdE0OlG|R
Love Will Tear Us Apart|Joy Division|801|4MPVP1iAWYk3Gk2lRmBsU0|R
Just Like Heaven|The Cure|871|5Qg8hWllFdbsu0Fp0Q5axn|R
Close to Me|The Cure|852|63EbhPn7ErTnAxJNZixVTS|R
Lullaby|The Cure|891|71KdrHdOLLcpds5mnhkGUJ|R
This Charming Man|The Smiths|832|4d9TyG2oembRJMoO6SHV0F|R
There Is a Light That Never Goes Out|The Smiths|862|0DhRkFf0VCWLkTP7jWQVgi|R
Bette Davis Eyes|Kim Carnes|811|7f7iz87M37o1f81paYaRcm|O
I Love Rock 'n' Roll|Joan Jett & The Blackhearts|811|7cMh8TwuCq6B10MgKF46gN|R
Kids in America|Kim Wilde|811|1YGZyfvdgZxzipWoWYVKxi|O
Call Me|Blondie|801|3eSBW2XL99PJEYFrsFKDAU|RO
The Winner Takes It All|ABBA|801|3oEkrIfXfSh9zGnE7eBzSV|O
Super Trouper|ABBA|801|0J2p4KYdr6Mg4ET6JPlbe1|O
Upside Down|Diana Ross|801|3spmBjPY8HCNCR6Y0H7Ahd|O
Celebration|Kool & The Gang|801|6a8K4QCWvuIcUWrAGcN4JN|O
Come On Eileen|Dexys Midnight Runners|821|0lj15qHIbi7gsO6CLfWbvF|O
The Message|Grandmaster Flash & The Furious Five|822|6291R3hyambna2HZF21oL1|H
Planet Rock|Afrika Bambaataa|823|57uygmIuQWb0PfsQ6CuepJ|HD
(You Gotta) Fight for Your Right|Beastie Boys|861||HR
Fight the Power|Public Enemy|892|26zWdOUpB6P9E9OtQQc0qp|H
Straight Outta Compton|N.W.A|881|5QKM7U6l7bMdJItolkM4x4|H
Push It|Salt-N-Pepa|871|3nqK8b1KfafTvxHjnp9CFA|H
Sweet Child o' Mine|Guns N' Roses|871|50qma2LfxTfAILyNlZEnpP|R
Welcome to the Jungle|Guns N' Roses|871|3ApODkZRvVrvj2v2UbbMUL|R
Paradise City|Guns N' Roses|871|7aksrY4ST4kt90L0ZxqZvB|R
Back in Black|AC/DC|801|08mG3Y1vljYA6bvDt4Wqkj|R
Hells Bells|AC/DC|801|69QHm3pustz01CJRwdo20z|R
Run to the Hills|Iron Maiden|821|5iISUj3hHSMkq8BIsOgHmH|R
The Number of the Beast|Iron Maiden|822|58D2104oOPXZXNUFKwi0jw|R
Ace of Spades|Motörhead|801|3CIOopLwvyMvXk97ZEksKO|R
Master of Puppets|Metallica|861|2MuWTIM3b0YEAskbeeFE1i|R
One|Metallica|882|2XxxpIKA2MU0ujdL7g4gUc|R
Rock You Like a Hurricane|Scorpions|841|58XWGx7KNNkKneHdprcprX|R
Still Loving You|Scorpions|841|7kjsCbksOZotNNHOvKsJJh|R
Never Gonna Give You Up|Rick Astley|871|6bnZlZvEmocCLdp0622Idi|O
You Spin Me Round|Dead or Alive|841|40A4eR3xf3ybS0GTemQZSd|OD
I Should Be So Lucky|Kylie Minogue|871|790ubVxlXH7JaBnXSZayk9|OD
You're My Heart, You're My Soul|Modern Talking|841|0Zn63G0XTiqXwr1KSmARWz|OD
Cheri, Cheri Lady|Modern Talking|851|5pHVEIn2RwZQn38qIfB3Rz|OD
Brother Louie|Modern Talking|861|2U3rcQTEC3Ob8I0D73hZtB|OD
Self Control|Laura Branigan|841|0EyuivrtAjXPUI1G9GX3Na|OD
Vamos a la playa|Righeira|831|27nfrOYTDXfhzDd8Qcy2aj|OP
Flashdance… What a Feeling|Irene Cara|831|1gbL6TqKuJOaUstIvMBMNc|O
Footloose|Kenny Loggins|841|1fjg7pVFo1kay6hTLkusEh|R
Ghostbusters|Ray Parker Jr.|841|5n6KNUynWpiQLZgBSHlC5s|O
(I've Had) The Time of My Life|Bill Medley & Jennifer Warnes|871|7LtQBRDDEbA8LU5ug1WcpM|O
Don't You (Forget About Me)|Simple Minds|851|3fH4KjXFYMmljxrcGrbPj9|R
Everybody Wants to Rule the World|Tears for Fears|851|1MtreDx5OtNgn8wGPjE4L5|RO
Shout|Tears for Fears|841|11leihwcsTVOTo1gxpgYNG|RO
Mad World|Tears for Fears|822|6y6UgJE9wu490hEE9pcExD|RO
It's a Sin|Pet Shop Boys|871|3GNwCZIv4xKUiyoaQfj9Ah|OD
Always on My Mind|Pet Shop Boys|871|07ABETRdek3ACMpRPvQuaT|OD
A Little Respect|Erasure|881|2RVQIq7bLi4Eu6xHPyQ46t|OD
Don't Go|Yazoo|822|3KuAa8Y79xlfJgYtBKbynY|D
Only You|Yazoo|822|3mGwufkovVPrzsJaXWg8PU|D
Big in Japan|Alphaville|841|0VFnIg6Kh8jnKwTzAACZzM|O
Forever Young|Alphaville|841|4ws6ZvEjihoJ9i4pd4wPnI|O
Road to Nowhere|Talking Heads|852|5gS8whHdcpbkdz0qonQZF8|R
Once in a Lifetime|Talking Heads|802|1Tr4K5MU5XYE44umXGDndd|R
Dancing in the Dark|Bruce Springsteen|841|7FwBtcecmlpc1sLySPXeGE|R
Born in the U.S.A.|Bruce Springsteen|841|0dOg1ySSI7NkpAe89Zo0b9|R
Fast Car|Tracy Chapman|881|2M9ro2krNb7nr7HSprkEgo|O
Don't Worry, Be Happy|Bobby McFerrin|881|4hObp5bmIJ3PP3cKA9K9GY|O
The Look|Roxette|881|79LdvxXi5JYUjhnO7v9Fi3|O
Eternal Flame|The Bangles|881|4xiaE15ARCs5CVPA6J8gmC|O
Walk Like an Egyptian|The Bangles|861|3plZG4ZdlqxIIZUSfieVO7|O
Ride on Time|Black Box|891|3pgainA2dH9c7e8JVYGRCN|D
Pump Up the Jam|Technotronic|891|21qnJAMtzC6S5SESuqQLEK|D
Where Is My Mind?|Pixies|882|6mcxQ1Y3uQRU0IHsvdNLH1|R
Here Comes Your Man|Pixies|892|1dWbgiZLWx2k9jCde6nsEh|R
Lambada|Kaoma|891|6xepovPqjvrkEw9Y5AMmTm|OD
Red Red Wine|UB40|831|3YdgxvbJckLf7FoFQXAEmh|O
Buffalo Stance|Neneh Cherry|882|6O1dqcICdNYfxDaiij4KZi|O
Never Tear Us Apart|INXS|871|1qQSRy9DjrGh3jtsSCU6B1|R
Need You Tonight|INXS|871|5eU8qMd0TpaLqTGDZJaLDs|R
The Boys of Summer|Don Henley|841|4gvea7UlDkAvsJBPZAd4oB|R
Total Eclipse of the Heart|Bonnie Tyler|831|1VrfLrBviw9A6JzRoo3t2C|O
Moonlight Shadow|Mike Oldfield|831|4dAgaMrchuSCRrol1AAthD|O
The Safety Dance|Men Without Hats|822|1V9C0pLA8yIVPLgjt8MFt8|O
Temple of Love|The Sisters of Mercy|833|5ywokkO0nKEjiQiX2H0oAG|R
This Corrosion|The Sisters of Mercy|872|2ZiAhZOpTjNgh3JpTGYAyh|R
Such a Shame|Talk Talk|842|4BixGe6AcqJU2etTzeh2cN|O
It's My Life|Talk Talk|842|4WN8TLWVCzuLcOeoLSiFUw|O
Voyage, voyage|Desireless|861|2Qp6cFHutloELLkfFcTRJu|O
99 Luftballons|Nena|831d|4ZhPLoMzZwewHLLjV1J15c|RO
Nur geträumt|Nena|821d|3xcbPKBesPsDjfpJIQzlxD|RO
Irgendwie, irgendwo, irgendwann|Nena|841d|7x3r1ze84VPJfnAc46LrTN|RO
Major Tom (völlig losgelöst)|Peter Schilling|821d|6oVrUqf9JNY9esOOhzGtNk|OS
Skandal im Sperrbezirk|Spider Murphy Gang|811d|6tTMiTeUU3ZmwSmKemwKHl|R
Schickeria|Spider Murphy Gang|812d|1mOIOim4QHFVKavrJQ8G90|R
Männer|Herbert Grönemeyer|841d|2PfEAFaaLabTXfmlV58LIj|RO
Bochum|Herbert Grönemeyer|841d|5bvy6LcrzT7wE5tKUbxFM1|RO
Flugzeuge im Bauch|Herbert Grönemeyer|842d|5PlEYPk4HcWmtgfTetplOT|RO
Der Kommissar|Falco|811d|6iaY8GPPmwO2Fm5awqMCev|O
Rock Me Amadeus|Falco|851d|0wbdaBHi8t5e7EqXV88nka|O
Jeanny|Falco|851d|6rC681xY0jZnp1RtPJEyZh|O
Eisbär|Grauzone|813d|2SSf9yO6zuxeutDRbfctTV|RO
Da Da Da|Trio|821d||RO
Ich will Spaß|Markus|821d|4NHO1vwPG2Do1Y3gByphbV|OP
Codo|DÖF|831d|5LeHzi6zItFT81Ik2EwCWo|OP
Goldener Reiter|Joachim Witt|802d|7sgbBeINoJ4TDUDIloK9li|RO
Der Mussolini|D.A.F.|813d|4sabJ9vyzJr4pQoc4Z6o8E|D
Ein Jahr (Es geht voran)|Fehlfarben|802d|6mMUoEgOl1yuGMJ6dfHzh6|R
Hurra, hurra, die Schule brennt|Extrabreit|802d|4LI4YCdKH2fLjyhtbtHXrY|R
Blaue Augen|Ideal|802d|2pCPSNMAsw0R5FQkkvr6ry|RO
Berlin|Ideal|803d|46fLCB8cIhNlL2o097sXop|RO
Eiszeit|Ideal|812d|4WOGvfip17yNBmLpPSZWBV|RO
Carbonara|Spliff|822d|5COn6boSPbSMJU7OSsshWk|RO
Dein ist mein ganzes Herz|Heinz Rudolf Kunze|851d|030dULvYNT5n8vYpIak51w|R
Westerland|Die Ärzte|881d|5aWpvFnByyWodgqYlC9kha|R
Hier kommt Alex|Die Toten Hosen|881d|69YoRmAMENjbevhz6cU3kU|R
Eisgekühlter Bommerlunder|Die Toten Hosen|832d|1VvZCnaVnrJyJeNPCz0KDT|R
Sonderzug nach Pankow|Udo Lindenberg|831d|1vlzhoQJKTmEVDmSXcFT4a|R
Horizont|Udo Lindenberg|861d|6oXjl47yMZ8AigDIqyMx0I|R
1000 und 1 Nacht (Zoom!)|Klaus Lage Band|841d|4WMgPbwKrdjFLmuun8U6b6|R
Ohne dich|Münchener Freiheit|851d|5Hw2aBg1Lxf0gyS4i2DlQa|OS
Sternenhimmel|Hubert Kah|822d|79hX0z70ufkP63Ocr4Jz4K|OS
Ein bisschen Frieden|Nicole|821d|5ZSfGGi8OF1vSSVNAWdQT1|S
Wahnsinn|Wolfgang Petry|831d|4TJxTqcaQs3yHyO58IGjmg|SPk
Santa Maria|Roland Kaiser|801d|1QfdQyzB3gsyVyiKPFahWK|SPk
Dich zu lieben|Roland Kaiser|811d|5GzkNnciQLCzWNRShLZTyI|S
König von Deutschland|Rio Reiser|861d|27Lf7We4AIoVqfzVKSn9V6|R
Junimond|Rio Reiser|862d|22CpeaLcxTA6tMe5grCUee|R
Als ich fortging|Karussell|873d|7kA0jx1b2bUPoOGztxx2SB|R
Verdamp lang her|BAP|811d|12Gf7Ffl7pxj7mQF1ehRBy|R
Kristallnaach|BAP|822d|2aZsp1KAJLMOaW2socza14|R
Fürstenfeld|S.T.S.|841d|2n3ERDAyw57jX3iLZfADse|OP
Ba-Ba-Banküberfall|Erste Allgemeine Verunsicherung|851d||OP
Küss die Hand, schöne Frau|Erste Allgemeine Verunsicherung|871d||OP
An der Nordseeküste|Klaus & Klaus|851d|7lg9reolractKDt8McON0K|P
Hello Again|Howard Carpendale|841d|4TwHWwirwPR5lQFeSSDhqr|S
Theater|Katja Ebstein|801d|0AwEdicbbKKAoB7ft7pJWI|S
Abschied ist ein bisschen wie sterben|Katja Ebstein|802d|03oJyMX0rRNwHT3Fb7mn2y|S
Aufrecht geh'n|Mary Roos|842d|6ozjeu8wUDx3GYjvgnW2gt|S
Stimmen im Wind|Juliane Werding|862d|0swD6DCpBdolN97nsBOR56|S
Das Würfelspiel|Juliane Werding|862d|25T7Jht5q5cFsRqqOB0jpc|S
Der wilde, wilde Westen|Truck Stop|801d|41aoBhWLEXpMEKoNRYAzhl|S
Manchmal möchte ich schon mit dir|Roland Kaiser|821d|0dRToa9ImNFUxV4AYEUQqw|S
Joana|Roland Kaiser|841d|5xofqZu5VoLiFbjqjICMaw|S
Adios Amor|Andy Borg|821d|12Cye03oanJURKlLMhbPmE|S
Arrivederci Claire|Andy Borg|822d|0iSRq1li0tV14LuvlfLXtN|S
Ich war noch niemals in New York|Udo Jürgens|821d|3IchfVcS6QwpKLFuRE1Qyd|S
Liebe ohne Leiden|Udo Jürgens & Jenny Jürgens|842d||S
Vielen Dank für die Blumen|Udo Jürgens|811d|02cSvFLlBC3sp9KAGsUSjZ|S
Freu dich bloß nicht zu früh|Gitte|802d|4k3ZWoIaOdDCyV0ZT27BvN|S
Ich will alles|Gitte|821d||S
Flieg nicht so hoch, mein kleiner Freund|Nicole|812d|2Lcv8vt469BQaTkk5ZpOV5|S
Jenseits von Eden|Nino de Angelo|831d|5FHGNSwieuYnK7CVOB9zzH|S
Mama Lorraine|G.G. Anderson|812d|50x04j4SACeP1bIG4EojXS|S
Sommernacht in Rom|G.G. Anderson|852d|5h87ecAlxNNuIDnpSof1zx|S
Die rote Sonne von Barbados|Die Flippers|861d|17746nT5RodRzc10dYUBds|S
Lotosblume|Die Flippers|892d||S
Samstag Abend|Hanne Haller|802d|1FepdR3kzpBqMKmuDyxc5G|S
Ibiza|Ibo|851d|5cDkS4YY5zmjjTUnrNTO5F|S
Bungalow in Santa Nirgendwo|Ibo|872d|14tMDFNCsxkzvckmEc2xPf|S
Der Nippel|Mike Krüger|801d|5kPosJ8nqmmORytqgqVntw|S
Zu nah am Feuer|Stefan Waggershausen & Alice|842d|74OOYbfWDrR0SIhKDtudz8|S
Stumme Signale|Claudia Jung|892d|6CiYcZEraf20Aciu4ewGk5|S
Für alle|Wind|852d|4NI6vN6Et8rxGZMIgLyAhL|S
Lass die Sonne in dein Herz|Wind|871d|3YyrctrJH5keZGRsxIX2vi|S
Die Fischer von San Juan|Tommy Steiner|832d|4vExNNjKGc2bUPTi1jyxsz|S
Johnny Blue|Lena Valaitis|811d|4WVRCrpr03aSgalLzTWzi9|S
Der Teufel und der junge Mann|Paola|802d||S
Der Himmel brennt|Wolfgang Petry|822d|6xhLJup51dtLYT7xbu0rLm|P
Sauerland|Zoff|832d||P
Polonäse Blankenese|Gottlieb Wendehals|811d||P
Sierra Madre|Zillertaler Schürzenjäger|871d|3bZbXUaEJkIDNEsw5155iF|P
Herzilein|Wildecker Herzbuben|891d||P
Patrona Bavariae|Original Naabtal Duo|882d||P
Gimme All Your Lovin'|ZZ Top|831|0OBwxFLu6Yj61s2OagYbgY|R
Sharp Dressed Man|ZZ Top|831|5u5sJKq5aoIbYyiUfBs7dg|R
I Want to Know What Love Is|Foreigner|841|04OjLvOApQve45B0ISx4XN|R
Juke Box Hero|Foreigner|812|139vZye7kKfLw1dYITnaVW|R
You Shook Me All Night Long|AC/DC|801|2SiXAy7TuUkycRVbbWDEpo|R
For Whom the Bell Tolls|Metallica|841|2dXsILW8gzkosqleHAvl0v|R
Breaking the Law|Judas Priest|801|1M47R8XJ9sVEUdeJw4Ymtq|R
Crazy Train|Ozzy Osbourne|801|36lTWZJnTwK5fL4quZQOcx|R
Holy Diver|Dio|832|57fqmDaokbxZ3TaB0jp39q|R
Rainbow in the Dark|Dio|832|2PpNgmrS9mAyrkRAwn6YPq|R
Raining Blood|Slayer|862|01Mpj13vURSO3cCLprPt5T|R
Wasted Years|Iron Maiden|862|3jSlzm8gFxQ7no7IV4DU9d|R
Pour Some Sugar on Me|Def Leppard|871|1aZLIbKEdsyqxyD6iNcrbA|R
Photograph|Def Leppard|832|6ZfnaOLNfOYRsGKoS2EWDO|R
Rebel Yell|Billy Idol|831|1f8k5yTtFJKl8AK4vh09n7|R
White Wedding|Billy Idol|821|0bvpSvOYt4KTfZIZJmyFOs|R
Eyes Without a Face|Billy Idol|832|2tL6Q4xXL4ijNInfRHCHJb|R
Alone|Heart|871|1NJnxgELaKprn45A7xzXwV|R
We're Not Gonna Take It|Twisted Sister|841|1hlveB9M6ijHZRbzZ2teyh|R
Cum On Feel the Noize|Quiet Riot|832|7h23UGMLtdtfgBd6wgmBFU|R
Rockin' in the Free World|Neil Young|891|4Y7fEQ4PAzhlLnLviRw2P4|R
Free Fallin'|Tom Petty|891|44Mmek058DbzJeVGt9q8iJ|R
Kickstart My Heart|Mötley Crüe|891|65HA9FsYyA2xro9RzNlNmy|R
Poison|Alice Cooper|891|1iQpStZpzBb5TOuTDKJKdj|R
Zu spät|Die Ärzte|841d|5FFGr69nqIPiNn9MTaHXKb|R
Freiheit|Marius Müller-Westernhagen|871d|6To9fZuSGJApjIP9CZJJda|R
Sexy|Marius Müller-Westernhagen|891d||R
Sweet Home (Alkohol)|Herbert Grönemeyer|843d||RO
Alkohol|Herbert Grönemeyer|841d|0fEuIosdE4UTHACOrmjR1f|RO
Rapture|Blondie|802|131Svaar2WXaVMg4IByw9V|H
Walk This Way|Run-D.M.C. & Aerosmith|861|2JeaPqOw6FS7jz6ytEq7T3|HR
It's Tricky|Run-D.M.C.|861|5IGUkmuTVroDG2PnaUiNFj|H
It's Like That|Run-D.M.C.|832|6EkU49LlNwhSu2rRwDTXfO|H
The Breaks|Kurtis Blow|802|6E2mMupccoAzTObKxGyYNP|H
Children's Story|Slick Rick|883|15PEKvEJzjA00atITSkDF0|H
Express Yourself|N.W.A|882|52IuMfbQa9aqRPz2oYPAI8|H
Me Myself and I|De La Soul|892|792UwI6utk5DMQUT1KXa5E|H
Bust a Move|Young MC|892|3IeCYkdKI55mNMl2o4vX0k|H
Blue Monday '88|New Order|883|2PeF8ZxDZzCs1yBuev47GU|DO
Infinity|Guru Josh|891|57osC7N99VQNvua3nTL1wl|D
Material Girl|Madonna|841|7bkyXSi4GtVfD7itZRUR3e|O
La Isla Bonita|Madonna|861|6r8k1vznHrzlEKYxL4dZEe|O
Bad|Michael Jackson|871|3FvQH46A4B37eNHjooIXcu|O
Smooth Criminal|Michael Jackson|871|4N7LcVNKV13oxts55xpdIx|O
Man in the Mirror|Michael Jackson|871|2u2udGmop1z67EPpr91km7|O
Everything She Wants|Wham!|842|5hXEcqQhEjfZdbIZLO8mf2|O
Gold|Spandau Ballet|831|2X9fsxb6O6bYEopJYmUbNC|O
Save a Prayer|Duran Duran|821|2ql1QzsOfDJnjLkHtcHCBS|O
Do You Really Want to Hurt Me|Culture Club|821|1CvYqGF4t3haWIZZOkofpx|O
Holding Out for a Hero|Bonnie Tyler|841|4ojl5o30oQFdavVkpYYgYk|O
Uptown Girl|Billy Joel|831|4Wl0E2btqhCJVmIQJYWgjE|O
We Didn't Start the Fire|Billy Joel|891|4ASIuMIjTZQRrsuwsb7J8d|O
I'm Still Standing|Elton John|831|1jDJFeK9x3OZboIAHsY9k2|O
Sacrifice|Elton John|892|0e3yhVeNaTfKIWQRw9U9sY|O
Hello|Lionel Richie|831|1b16zIZIdL2LIMfDiANwIk|O
All Night Long|Lionel Richie|831|4giIdAr7Plyu5LQzBOR4FP|O
Physical|Olivia Newton-John|811|0bB0aRsAB2CTYRCeoMOFHU|O
Walking on Sunshine|Katrina & The Waves|831|1ZIjioMbsEXmlEK071kuuZ|O
Venus|Bananarama|861|7HFQm6GMKSL1cQcnGuj6Tv|O
Heaven Is a Place on Earth|Belinda Carlisle|871|3Oqv9P78rQeKXP8JGgcU36|O
It Must Have Been Love|Roxette|871|24qLrMUVVQpwUG1MTDm6ZY|O
Listen to Your Heart|Roxette|881|1qIKynV6YQZgocodkPdCy7|O
Leuchtturm|Nena|831d|4s5c5vqVno63R0QvWCiDMN|OR
Wunder geschehen|Nena|891d||OR
Halt mich|Herbert Grönemeyer|882d|5zuWCYgg7PbIB1ytoaSbLP|OR
Was soll das|Herbert Grönemeyer|881d|1j6oVSSGsBc1LUCcOH8bhP|OR
Major Tom (Coming Home)|Peter Schilling|832|4zzvbl5Z5ydGTZZcsWnc5W|OS
Pizza wundaba|Höhner|872d|0l7eLkB92IUAGvrpBBYNbT|P
Da steht ein Pferd auf'm Flur|Klaus & Klaus|831d|7a80CrjpixyWMXZE8NmLmR|P
Hier kommt Kurt|Frank Zander|891d|6RE97TNubJ4EMkoULibMLw|OP
Irgendwann, irgendwo, irgendwie|Jürgen Drews|893d|60lzmWqXqfT5HkvxYXPOPI|P
Macho Macho|Rainhard Fendrich|881d|6PbnZaAXXN9NtlByibpXaT|OP
I am from Austria|Rainhard Fendrich|891d|4k6YVbT54FVcFI5dKqKWPZ|OP
Es lebe der Sport|Rainhard Fendrich|832d|7L3Tasv1uAL1INJn041Gmu|OP
Strada del Sole|Rainhard Fendrich|812d|1W7YtSp12pg0SQuEsjW9sZ|OP
Winke Winke|Höhner|813d|1BYhqqK2YaUL9nNywcTZ2A|P
Bye Bye My Love|Bläck Fööss|852d|54Rf1pRKri0RKD389CkO4W|P
Katrin|Bläck Fööss|843d|0OSMWvC6w6gyqorftW1DGc|P
Sieben Tage lang|Bots|801d|5X76THW8MG25ZKr2Ja8Rj0|R
Lieb mich ein letztes Mal|Roland Kaiser|812d|5u56LAhgBwzBvLEF2LHEew|S
Ich glaub, es geht schon wieder los|Roland Kaiser|881d|4FYQd4t0AjLX5IcxcgSdlI|S
Dann heirat' doch dein Büro|Katja Ebstein|803d|0ZoaCxkHqajT1kEc0URVKf|S
Nacht voll Schatten|Juliane Werding|831d|6QfxUvYrvQey2KwK4r4Rao|S
Sonne auf der Haut|Juliane Werding|843d|3QypZwdiawF6RlqULJ5lEG|S
Sehnsucht ist unheilbar|Juliane Werding|863d|7aq18SdztU5YTkj85G10b1|S
Nur für dich|Mireille Mathieu|833d|7idWubzl0YMSxL49LgPljR|S
Sonne in der Nacht|Peter Maffay|852d|3W7vuxEpcvr6EzXfCfxm3J|S`,
90:`Smells Like Teen Spirit|Nirvana|911|56Cub3qT0VhFQd2Wiblv2w|R
Come as You Are|Nirvana|911|6N0ZAWkJUWUI0QYG2VwHmL|R
Heart-Shaped Box|Nirvana|932|144IMbY4x1EeUnjYr2uDcB|R
Losing My Religion|R.E.M.|911|6bCPryuQjsts5cEybA3Nb5|R
Everybody Hurts|R.E.M.|921|0DOF4L7UE2oXBccF36nwLb|R
Man on the Moon|R.E.M.|922|2SW9TRJnosf3oD27rVtX5J|R
Nothing Else Matters|Metallica|911|40N7WL7IzHqu8qBZee5M52|R
Enter Sandman|Metallica|911|3a4mYcIroIRbBJOOb8yseK|R
One|U2|911|3G69vJMWsX6ZohTykad2AU|R
Under the Bridge|Red Hot Chili Peppers|911|5PclxRY6shIQzSKxxbdZso|R
Californication|Red Hot Chili Peppers|991|34KTEhpPjq6IAgQg2yzJAL|R
Scar Tissue|Red Hot Chili Peppers|992|2QOMGq8wVTZbLmh7McrvgF|R
Alive|Pearl Jam|911|1L94M3KIu7QluZe63g64rv|R
Black Hole Sun|Soundgarden|941|7fURZRPkB2S70sYR1naKTK|R
Killing in the Name|Rage Against the Machine|921|3FUS56gKr9mVBmzvlnodlh|R
Creep|Radiohead|921|70LcF31zb1H0PyJoS1Sx1r|R
Karma Police|Radiohead|971|4ATqRSUOTSCRAVTHVL05qg|R
No Surprises|Radiohead|972|10nyNJ6zNy2YVYLrcwLccB|R
Wonderwall|Oasis|951|0A6sqSxlqml1wjQLjuM4BH|R
Don't Look Back in Anger|Oasis|951|1gYNo6sCys1dJEIFcgqlYr|R
Live Forever|Oasis|942|1D2SVYXZdtNfJCg8wZWvVz|R
Song 2|Blur|971|3GfOAdcoc3X5GPiiXmpBjK|R
Girls & Boys|Blur|941|4aVICXthzqhJ0oaExmwHNJ|R
Common People|Pulp|951|2fXKyAyPrEa24c6PJyqznF|R
Bitter Sweet Symphony|The Verve|971|1oWcRPzA567mZhbVfUOWw5|R
Basket Case|Green Day|941|6L89mwZXSOwYl76YXfX13s|R
Good Riddance (Time of Your Life)|Green Day|971|6ORqU0bHbVCRjXm9AjyHyZ|R
Self Esteem|The Offspring|942|1FkoVC85Ds3mFoK0fVqEqP|R
Pretty Fly (For a White Guy)|The Offspring|981|0TLwtioM2WA1frrMg59mPW|R
Buddy Holly|Weezer|942|5HJi63X1utQNC0B0S4FePJ|R
1979|The Smashing Pumpkins|951|3h5zik31hTTat9jmpCZZNC|R
All the Small Things|blink-182|991|27ijgdtCgSBVGPrEsGTxeU|R
Everlong|Foo Fighters|971|5UWwZ5lm5PKu6eKsHAGxOk|R
Zombie|The Cranberries|941|7EZC6E7UjZe63f1jRmkWxt|R
Linger|The Cranberries|932|3he87w7hOpYfXistBZVPza|R
Ironic|Alanis Morissette|951|4oGTdOClZUxcM2H3UmXlwL|R
You Oughta Know|Alanis Morissette|951|3jS7bB0oXVOwGFZn3aE5NV|R
Torn|Natalie Imbruglia|971|0KDaN0HL3TcJVTbXlQCEsS|O
What's Up?|4 Non Blondes|921|7ENlisj7hfBBAa4srACG56|R
Runaway Train|Soul Asylum|921|3Ib3SJV8ZXuLvDiDb2w1As|R
Mr. Jones|Counting Crows|932|775moiHFrYKJf6QathlMAR|R
Iris|Goo Goo Dolls|981||R
Mmm Mmm Mmm Mmm|Crash Test Dummies|931|31v2AQlx4pDI7kmnLxBkem|R
Loser|Beck|932|5PntSbMHC1ud6Vvl8x56qd|R
Sabotage|Beastie Boys|941|0Puj4YlTm6xNzDDADXHMI9|HR
Intergalactic|Beastie Boys|981|5fpizYGbi5IQoEraj6FP0R|HR
Firestarter|The Prodigy|961|79CUrU5o2KAVDTNm4x3eGU|D
Breathe|The Prodigy|961|0Ja4hLKiUSw01E01pJ1yGr|D
Smack My Bitch Up|The Prodigy|972|48vDCZIRmrFO33fH4QU4ij|D
Around the World|Daft Punk|971|1pKYYY0dkg23sQQXi0Q5zN|D
Da Funk|Daft Punk|952|0MyY4WcN7DIfbSmp5yej5z|D
Block Rockin' Beats|The Chemical Brothers|972|1FNvrp5K02oThumS6gllzp|D
Praise You|Fatboy Slim|981|3yGy1JYz3zQKlxSgjgpQqX|D
The Rockafeller Skank|Fatboy Slim|981|7mCQK9YB25WZw1saUjfL4e|D
Children|Robert Miles|951|6DbquFgIIfzZq2sxesLjwU|D
Insomnia|Faithless|951|3XTefle3zvDkjgS1Fiq14A|D
God Is a DJ|Faithless|981|3FuynuHO1FS78QWerDQmn8|D
Born Slippy .NUXX|Underworld|952|7xQYVjs4wZNdCwO0EeAWMC|D
Teardrop|Massive Attack|981||D
Unfinished Sympathy|Massive Attack|912|7gLEp8WngcojxiVlu37hGA|D
Glory Box|Portishead|942|5AP1DPsMOViF7A2GqCls7W|X
Porcelain|Moby|992|6EXi6ZqTITKGtVBKqbphjL|D
Sandstorm|Darude|991|6Sy9BUbgFse0n0LPA5lwy5|D
9 PM (Till I Come)|ATB|981|2J7qu2fjd1LIlmod3FMk85|D
The Power|Snap!|901|3P5dVXm98CgVuEpcW2HsUk|D
Rhythm Is a Dancer|Snap!|921|1IWzfq3sLedGQ3fb2hAMBA|D
What Is Love|Haddaway|931|0DXswAITgjQTi7anZG33af|D
Mr. Vain|Culture Beat|931|2rTYgHxgcndkUrRoU7x0Sv|D
No Limit|2 Unlimited|931|3eki7DyZcol1GT82YbfdIE|D
Freed from Desire|Gala|961|3Ucr6hQQuY8cZ0UqXV8uO2|D
Coco Jamboo|Mr. President|961|5fRvePkRGdpn2nKacG7I6d|D
Cotton Eye Joe|Rednex|941|0Vuh6pK5ph56I7V8jFCmiV|D
It's My Life|Dr. Alban|921|6HdM7gzXVgcpepv276raog|D
All That She Wants|Ace of Base|921|12BbMJsJi65mxneq6c9Lm7|OD
The Sign|Ace of Base|931|3JXzEzQCYrblna7SCaegAm|OD
Be My Lover|La Bouche|951|7FoUzKTSQp25oe32pY9z5p|D
Scatman|Scatman John|941|623rRTKwGmgjH6sjE9uWLh|D
Macarena|Los del Río|931|4oaj36KzXRgDg4McgcTsZK|OP
Hyper Hyper|Scooter|941|5aqJgYLU6IRSSLqMMPYN9X|D
How Much Is the Fish?|Scooter|981|03pGjdcjdFQ6dOqefm15P7|D
Barbie Girl|Aqua|971|6qPWmXOXPnVB5lxH7EScHB|OD
Blue (Da Ba Dee)|Eiffel 65|981|2yAVzRiEQooPEJ9SYx11L3|D
Wannabe|Spice Girls|961|6kvOKYaUPPor2O53DqRFLi|O
...Baby One More Time|Britney Spears|981|52SrRaRC2SlJ2dno1flkg2|O
I Want It That Way|Backstreet Boys|991|2KMwtsWwL5QDtSpm814tju|O
Everybody (Backstreet's Back)|Backstreet Boys|971|0671w7RklTRSHd6rjhvUvS|O
Genie in a Bottle|Christina Aguilera|991|6xgxkgLHqPzaxP5ftjGBjZ|O
Livin' la Vida Loca|Ricky Martin|991|0Ph6L4l8dYUuXFmb71Ajnd|O
Believe|Cher|981|6MiNZJ178L6ypTnBt2G4BJ|O
My Heart Will Go On|Céline Dion|971|6e7N7cQ8MuPtu3FweRQYJz|O
I Will Always Love You|Whitney Houston|921|7he2wB7bokqrTm6ibtDukr|O
Kiss from a Rose|Seal|941|1PWr0slMAsDefw5dqapu2e|O
Gangsta's Paradise|Coolio|951|3P2CQ3VbkRJilviCuOGZl4|H
California Love|2Pac & Dr. Dre|951|11a3xNogtu0vMBE5xDCEIG|H
Changes|2Pac|981||H
Juicy|The Notorious B.I.G.|941|4PbXY3GM9ZcdnDlLmQ3BDD|H
Hypnotize|The Notorious B.I.G.|971|0sm6VXfbJutluHJpgTR7WL|H
Nuthin' but a 'G' Thang|Dr. Dre & Snoop Dogg|921|7o6ZZUoOBThCKjkWQMVrbA|H
Still D.R.E.|Dr. Dre & Snoop Dogg|991|503OTo2dSqe7qk76rgsbep|H
C.R.E.A.M.|Wu-Tang Clan|932|119c93MHjrDLJTApCVGpvx|H
It Was a Good Day|Ice Cube|921|3dN0re4Ux685ZzJdBjM4Wq|H
Insane in the Brain|Cypress Hill|931|6kdeQCVVH8bv8MQJ1uK9DQ|H
Jump Around|House of Pain|921|0SGSX0tSFwx4KF4os7r2q3|H
Killing Me Softly|Fugees|961|7IuR13GY471Tbz4lp9DKOZ|H
Ready or Not|Fugees|961|2OlPVrwql0O6SoSvo5Fp7g|H
Doo Wop (That Thing)|Lauryn Hill|981|0uEp9E98JB5awlA084uaIg|H
My Name Is|Eminem|991|5k7zON2QahcMSl4CFlJ0Kx|H
No Scrubs|TLC|991|3NpsJc5SOINskuK3z08Q9C|H
Waterfalls|TLC|941|4wJ8ohShAABTiQoEukLeKO|H
Say My Name|Destiny's Child|991|2gSyc23Hua25fqSFpgAh6W|H
Regulate|Warren G & Nate Dogg|941|3DwUBnzeCdbdSQ0872HRLN|H
U Can't Touch This|MC Hammer|901|1evfVtHkJIJdZezzgvAvNX|H
Ice Ice Baby|Vanilla Ice|901|66AiuTr5v9tw6B8gXau2aU|H
Vogue|Madonna|901|4ANQXyYt7pDRjatovvNAPv|O
Frozen|Madonna|981|2II03llydk4YnkBBvoYB3B|O
Black or White|Michael Jackson|911|7EsjkelQuoUlJXEw7SeVV4|O
Earth Song|Michael Jackson|951|4GCGH6TJ69neckwITeBFXK|O
Thunderstruck|AC/DC|901|57bgtoPSgt236HzfBOd8kj|R
Wind of Change|Scorpions|901|5WSsTyBvMEFG3ac6JKb9gY|R
Nothing Compares 2 U|Sinéad O'Connor|901|5GHY1DFWKz3Prg2V0Iodqo|O
Enjoy the Silence|Depeche Mode|901|1JekRMGQ8iN4G1AAdh0SBa|OD
Virtual Insanity|Jamiroquai|961|24SUWisv2lYQiB3bVpE1sn|O
Lovefool|The Cardigans|961|62jHQVg24Wxjya8UKUIOGZ|O
My Favourite Game|The Cardigans|982|7gjm1sq5ALU5svBSi9g178|O
Lemon Tree|Fool's Garden|951|2epbL7s3RFV81K5UhTgZje|O
Two Princes|Spin Doctors|911|4ePP9So5xRzspjLFVVbj90|R
Smooth|Santana & Rob Thomas|991|0n2SEXB2qoRQg171q7XqeW|R
Mambo No. 5|Lou Bega|991|3l8WwsQTLPysuRph7WIRYq|OP
November Rain|Guns N' Roses|911|3YRCqOhFifThpSRFJ1VWFM|R
Sweet Harmony|The Beloved|932|5lSOVaPDk7x9Ey6c9DqGZx|O
Joyride|Roxette|911|6gRrBRrtwSB9CYbHJx4MIe|O
Would I Lie to You?|Charles & Eddie|922|3PkvYP6223QO3xlW2THd1x|O
Human Behaviour|Björk|933|6Kz3o55LxMA11GbvFXHFtX|O
Verdammt, ich lieb' dich|Matthias Reim|901d|4lBBoyZgJfm0Epu4xbZisU|SPk
Engel|Rammstein|971d|0xQZkTxb49QpopIZQhKJUY|R
Du hast|Rammstein|971d|6uEvFCaOqXyEidoO8BZbyh|R
Schrei nach Liebe|Die Ärzte|931d|4P4PHxZQ1FcwQKKnfEPsAZ|R
Männer sind Schweine|Die Ärzte|981d|3oTqsRhrOvnUEavb1NQIWa|R
MfG|Die Fantastischen Vier|991d|6JwCgDblTRlL0H5tLJd3H5|H
Die da!?!|Die Fantastischen Vier|921d|0LFq9xNDSgspBQlmaFfpat|H
Sie ist weg|Die Fantastischen Vier|951d|4g2AiWEFF5SWwVW4GREicS|H
Jein|Fettes Brot|961d|22f8RBGm0xklH4wSh36J3w|H
Nordisch by Nature|Fettes Brot|951d|2Che7r8NY2SKM4tyKx0Htt|H
A-N-N-A|Freundeskreis|971d||H
Zehn kleine Jägermeister|Die Toten Hosen|961d|45H22MvIeTR6wDcSKkR0sF|R
Alles aus Liebe|Die Toten Hosen|931d|2WFZXkRsALv5kC6HFIAsuG|R
Millionär|Die Prinzen|911d|6bEffssIb32Yk7HCfFn3qA|O
Küssen verboten|Die Prinzen|921d|1Y8s5Imw2ZegCHWi8xHJGW|O
Alles nur geklaut|Die Prinzen|931d|6X1mehC9bJ1ExEip4HB79W|O
Katzeklo|Helge Schneider|931d|45P5X44bMEMZUsSU4Ij7GE|X
Mief!|Die Doofen|951d||OP
Lena|PUR|901d|3MENXwdwyzSvRBYeYf5pgd|O
Abenteuerland|PUR|951d|2MkQjX76Pru9NlUa2XV011|O
Tausend Tränen tief|Blumfeld|993d|0wfMIdbj6MtWdkBSha9kjN|O
Drüben auf dem Hügel|Tocotronic|953d|7mUkCLV3Qcl46zY8v2OFQn|R
Let There Be Rock|Tocotronic|993d|7xZC5YAXNOTjCjSKooHarx|R
Ohne dich|Selig|942d|4V4RN6eA2xvq6fGbEJpdUx|R
Was hat dich bloß so ruiniert|Die Sterne|963d|4yN4b2HrnqV6lUOSBKlcC3|R
Reimemonster|Afrob & Ferris MC|992d|0pgx8fWphTTM9Kv5KjWpXy|H
Weinst du|Echt|991d|2RjnnOuAvosOSAZhZQ50kO|O
Du trägst keine Liebe in dir|Echt|991d|21aT5lIYHjyBIFrXNbNY5U|O
Ich find' dich scheiße|Tic Tac Toe|951d|0sP5kWa0azj9ucsZCSQxUS|OH
Verpiss dich|Tic Tac Toe|961d|0hWaBqfcddUlqOk33fpx3G|OH
Warum?|Tic Tac Toe|971d|5BIBEkKiBRtL8n9XaSuQtC|OH
Guildo hat euch lieb!|Guildo Horn|981d||S
Maschen-Draht-Zaun|Stefan Raab|991d|6De4KIVhsPbITD4N86fmlF|OP
Kling Klang|Keimzeit|932d|2PqKNYsquDC99ZEcQvdGnz|O
Das erste Mal tat's noch weh|Stefan Waggershausen & Viktor Lazlo|901d||S
Ich hab' geträumt von dir|Matthias Reim|901d|5WTotrodu9v1bh2FLdnTzo|S
Die Gefühle haben Schweigepflicht|Andrea Berg|952d|6XAhhD4ZbcHoPm7FdcFzbS|S
Verlieben, verloren, vergessen, verzeih'n|Wolfgang Petry|921d|2WysCkH85JSZbWAAIsLQWE|P
Die längste Single der Welt|Wolfgang Petry|961d|2D2OjfojfzrVE1UMNSa76x|P
Weiß der Geier|Wolfgang Petry|971d|3wQdEGysnBCb3IPfUj0OY3|P
Bronze, Silber und Gold|Wolfgang Petry|962d|0hSdgZIeVfzp7CqNwc8Ff9|P
Anton aus Tirol|DJ Ötzi|991d||P
Zehn nackte Friseusen|Mickie Krause|991d||P
König von Mallorca|Jürgen Drews|992d|4JEh7Ud0JJQrTGgFzHSutR|P
Die Karawane zieht weiter|Höhner|981d||P
Schenk mir dein Herz|Höhner|962d||P
Denn wenn et Trömmelche jeht|De Räuber|931d||P
Die Manege ist leer|Olaf Henning|982d||P
Die Hände zum Himmel|Kolibris|981d||P
Einen Stern|Nik P.|983d||P
I'd Do Anything for Love|Meat Loaf|931||RO
Fear of the Dark|Iron Maiden|921|05Q7Z7rXnayPhSd2RbToLt|R
Learning to Fly|Tom Petty|912|5lGE5bsOeh1Zpf20fdcqmY|R
Walk|Pantera|922|18VO9cif3fGKJPqCXnkPgX|R
Cowboys from Hell|Pantera|902|44y45JuAOkdGXxonsUH8yP|R
Even Flow|Pearl Jam|911|6QewNVIDKdSl8Y3ycuHIei|R
Would?|Alice in Chains|922|2da0KrvLB5acEfw9bCnwQY|R
Man in the Box|Alice in Chains|902|10IcCaGQCnzU1RJY1WG8Zg|R
Lithium|Nirvana|911|5WCO8McOtMU6T1Xy4NodyT|R
Bullet with Butterfly Wings|The Smashing Pumpkins|951|1qVPit80BXiRwxy7p8OCld|R
The Kids Aren't Alright|The Offspring|981|1K0UPqCX8GbxIA5J9agte5|R
When I Come Around|Green Day|941|1Dr1fXbc2IxaK1Mu8P8Khz|R
Fly Away|Lenny Kravitz|981|4uJCfG2jvMXxOPUg4MBYNA|R
Are You Gonna Go My Way|Lenny Kravitz|931|6hmiByvUq4bddkDsCRyUnn|R
Every You Every Me|Placebo|981|5S3K25NtSmKRZWbM4WN8IW|R
Freak on a Leash|KoЯn|981|6W21LNLz9Sw7sUSNWMSHRu|R
Blind|KoЯn|942|1pr9TZGOXeJUggIal1Wq3R|R
Break Stuff|Limp Bizkit|991|1iwbpQYIFDNAoB1CKffutx|R
Wait and Bleed|Slipknot|992|15DLl1r2zi07Ssq5RT1yT0|R
Learn to Fly|Foo Fighters|991|5OQsiBsky2k2kDKy2bX2eT|R
Bonnie & Clyde|Die Toten Hosen|961d|2hZAJcLnFGk6V50TiD7yzm|R
Pushed Again|Die Toten Hosen|982|5Css7yyZmzTcOR2OH00FZa|R
Wünsch dir was|Die Toten Hosen|931d|1uwKheREvZPoKTbZ72usSV|R
Willenlos|Marius Müller-Westernhagen|941d|46vOwVfosQJ4bFdY1ryVnU|R
Seemann|Rammstein|952d|7LQ1G6zaXDwQH7bp3RtzIY|R
Ist es wichtig?|Selig|953d|2Z5gcC9d5KKz8l5GFvHO19|R
Rebell|Die Ärzte|982d|40XVlo9EB7accZxq4cskhc|R
Can I Kick It?|A Tribe Called Quest|902|1gSDTZHemEViEBiXysrlo0|H
O.P.P.|Naughty by Nature|912|63SrsjXTymapYKSj9xDqH9|H
Summertime|DJ Jazzy Jeff & The Fresh Prince|912|6Iblet1QGgY8TLPZ7GxFPZ|H
Gettin' Jiggy wit It|Will Smith|971|0weAUscowxeqDtpCgtbpgp|H
Miami|Will Smith|971|6e8Ou0wiqAzIpWb2eSxll8|H
Shook Ones, Pt. II|Mobb Deep|952|33ZXjLCpiINn8eQIDYEPTD|H
N.Y. State of Mind|Nas|942|0trHOzAhNpGCsGBEu7dOJo|H
If I Ruled the World|Nas & Lauryn Hill|962||H
Protect Ya Neck|Wu-Tang Clan|922|1Sgj10byiGzPpI2IrXSFEn|H
Hail Mary|2Pac|962|5LL9WYtMDQ2I5mNT3vuaqJ|H
Ambitionz Az a Ridah|2Pac|962|5g9lS8deSIxItFBmZRC4vN|H
Dear Mama|2Pac|952|6tDxrq4FxEL2q15y37tXT9|H
Big Poppa|The Notorious B.I.G.|942|1ndYZAzwf7N3E8Zom8M9lg|H
Mo Money Mo Problems|The Notorious B.I.G.|971||H
I'll Be Missing You|Puff Daddy & Faith Evans|971||H
Tha Crossroads|Bone Thugs-N-Harmony|962|0UUSebzzrC8hKiVcX8fBsz|H
Gin and Juice|Snoop Dogg|931|4HsKuTW23u91YGj5QNg8oS|H
Who Am I (What's My Name)?|Snoop Dogg|931|5dTAf41pEWKQb5n9rY4xKV|H
The Next Episode|Dr. Dre & Snoop Dogg|991|4LwU4Vp6od3Sb08CsP99GC|H
Forgot About Dre|Dr. Dre & Eminem|991|7iXF2W9vKmDoGAhlHdpyIa|H
Hard Knock Life|Jay-Z|981|2YIjojA9bKEcD4ScEiBg2q|H
Big Pimpin'|Jay-Z|992||H
Still Not a Player|Big Pun|983||H
Ruff Ryders' Anthem|DMX|981|1BKT2I9x4RGKaKqW4up34s|H
Party Up|DMX|992|75MpmV7VbLbPqkC6RPcasO|H
No Diggity|Blackstreet & Dr. Dre|961|7u7xRIdlYJGWe6gEghP4Jl|H
This Is How We Do It|Montell Jordan|951|0GlI2DY6r4IwQWx0tY748p|H
Pony|Ginuwine|961|6mz1fBdKATx6qP4oP1I65G|H
Creep|TLC|942|3XWLDaujKRv15fnJ5lNuIQ|H
Fremd im eigenen Land|Advanced Chemistry|923d|4NUg69AakDv124Kc0RKLsv|H
Tag am Meer|Die Fantastischen Vier|932d|1AWz2AbGsiaReKcv66lqBO|H
Populär|Die Fantastischen Vier|953d|5ponxuL1ZRZZ2Kcl477KXz|H
Füchse|Absolute Beginner|982d|7EbKANhHQqAkVQ9q456EJo|H
Liebes Lied|Absolute Beginner|981d|6YzYyeMV5MY7wHOGskZdzf|H
Hammerhart|Absolute Beginner|982d|0LxKGciKtDGXZ7B7t6NqWZ|H
K2|Absolute Beginner|983d||H
Mit dir|Freundeskreis & Joy Denalane|991d||H
Better Off Alone|Alice Deejay|991|5XVjNRubJUW0iPhhSWpLCj|D
L'amour toujours|Gigi D'Agostino|991|4CTJQrzzjvgTVOF0wFIvdZ|D
Bla Bla Bla|Gigi D'Agostino|991|4ucDS0VDsx0BuHRqjHD8yf|D
The Riddle|Gigi D'Agostino|991|3SLSw7oIeZbFRYgGHzdemL|D
For an Angel|Paul van Dyk|941|3PbDqZ1VMsBTjXCbs6Jv7P|D
Don't Stop!|ATB|992|3fixKmGxTFsRN8AyGRlaxO|D
Silence|Delerium & Sarah McLachlan|992|31JRsVozpL4uCXC3nRR9j8|D
Greece 2000|Three Drives|973|0KgciKBUO7Wl18eX4Ldhq7|D
Café del Mar|Energy 52|932||D
Age of Love|Age of Love|902||D
Somewhere Over the Rainbow|Marusha|941|6WK2R6UwBGMxiu7qrT72kj|D
Sonic Empire|Members of Mayday|972|0qKiU2HIjztbGznVFQYRS7|D
Kernkraft 400|Zombie Nation|991|7dGZruiUrC1GSGUJkGy9r8|D
Das Boot|U96|911|5A3IdgGphzKS2etiGFB73S|D
Love Sees No Colour|U96|933|2PGjFcPL97hi4n6HcADdWT|D
Sing Hallelujah!|Dr. Alban|921|1ohbjkuczl6hEoYEo931PH|D
Rhythm of the Night|Corona|931|5UluajT3iarHqTsNMJXhAt|D
Baby Baby|Corona|952|0kUGhnNaBqZt7SRznTaAEq|D
Another Night|Real McCoy|931|3pEuO9J2MTEmec8kUfYYvl|D
Run Away|Real McCoy|942|0ibYVniVLMJWvc3eNfYk8T|D
Saturday Night|Whigfield|921|5vu0SrOmfXVZfRCBl8sABH|D
Move On Baby|Cappella|942|0JuiME1MFhPGyR6fE7NN2z|D
U Got 2 Let the Music|Cappella|932|7ypgrrZ56l2km2hbrKYE49|D
Move Your Ass!|Scooter|951|6cwfyKe3Yz2fAjwCJXNtAM|D
Fire|Scooter|972|1G66rGdK626Q0TrYajIJ6l|D
Dreams (Will Come Alive)|2 Brothers on the 4th Floor|942|4Fqm5rqB0WMx0hPOwgRjFr|D
Get Ready for This|2 Unlimited|911||D
Twilight Zone|2 Unlimited|922|78ePMYOtObETLaxVEVizXl|D
Maximum Overdrive|2 Unlimited|932|1J1RnIHwcJOFMyQX5ORw71|D
Gypsy Woman (She's Homeless)|Crystal Waters|911|2jBQYMPjY0UspZAVyYPRUG|D
Show Me Love|Robin S.|901|51RRrtrkcOYrd1NT8nzzrM|D
Life|Haddaway|931|5ep8e1ZbIjtUajhcsskkpb|D
Finally|CeCe Peniston|911|2WpCr1ls4bjL54NAcN5DAA|D
Everybody's Free (To Feel Good)|Rozalla|911|7f0ijevGLBqbJj9dOYfDuN|D
Rhythm Is a Mystery|K-Klass|913|27kKrfGjxtsLHggpC33MCR|D
Music Sounds Better with You|Stardust|981|2XbvOJb6v0IAvFvG4KgiBq|D
Horny '98|Mousse T.|981|7EDXQGt60jeqTsLyv3I6js|D
Bailando|Loona|981|0oxOXYVVZ7vDknU6kagLwO|D
Boom, Boom, Boom, Boom!!|Vengaboys|981|5N6M8yDiMV32T6Rkzh8EbW|D
We Like to Party!|Vengaboys|971||D
We're Going to Ibiza!|Vengaboys|991|6trzHhvr6xqYJkNnbWwXz2|D
Up & Down|Vengaboys|982|3uyJrbOnK7fMunoFjRfsew|D
Doctor Jones|Aqua|971|7pwBWXciUDqOyIvtj82Wcn|DO
Dub-I-Dub|Me & My|952|34zbPJOhBLVd4sYbHSV7nr|D
Samba de Janeiro|Bellini|971|4YopUHLBgDj3l17HYm2OoX|D
Hey Boy Hey Girl|The Chemical Brothers|991|7kXmJwrZGIhDaLT9sNo3ut|D
Right Here, Right Now|Fatboy Slim|981|4vUUCGywCsZy0Dk1QFwxTX|D
Red Alert|Basement Jaxx|992|1lLacHBitnE9H4bdN3CefH|D
Out of Space|The Prodigy|922|4is6gpAdIzeNLGMT4WJZbA|D
No Good (Start the Dance)|The Prodigy|941|3E05LBHgRrtlcElkZ2OmaS|D
Voodoo People|The Prodigy|942|6ZQlYe9Gn95f06BgLf3mCe|D
I See You Baby|Groove Armada|992||D
Sun Is Shining|Funkstar De Luxe & Bob Marley|992|2DajE0CW2dyJ4xwfGkql9S|D
Wizards of the Sonic|Westbam|943|0PjDzTejLwWrADGKtxzMA4|D
Zeit für Optimisten|Blümchen|983d||D
Herz an Herz|Blümchen|951d|1X7654uBsdVKnZAqyIJT7y|D
Boomerang|Blümchen|961d|5PaW103JAFUqDlNpw4GXsT|D
Kleiner Satellit (Piep, Piep)|Blümchen|952d|7Hi738fpVjrQ5bilTmemJC|D
Du und ich|Blümchen|963d|6RDMhEbMAysbQZTL7ygMzh|D
Eins, zwei, Polizei|Mo-Do|941d|015p8TgFahkz0viuux9YGJ|D
Supergut|Mo-Do|953d||D
Freedom! '90|George Michael|901|6ngKwfxebfjXaU5jcH9CWJ|O
Truly Madly Deeply|Savage Garden|971|013AWvizllIUEC2FOBzOnh|O
Angels|Robbie Williams|971|1M2nd8jNUkkwrc1dgBPTJz|O
Let Me Entertain You|Robbie Williams|971|6woH4yAjIc7B13EGEdRhn9|O
Back for Good|Take That|951|6vcdzohhBSbNdsZBh5IRpQ|O
Everything Changes|Take That|932|5pMKlHomx2n08mW9V6pjOK|O
2 Become 1|Spice Girls|961|7p8z6Xie8T5dY5GC349uDr|O
Quit Playing Games|Backstreet Boys|961||O
Show Me Love|Robyn|972|4cwKBnmJ1ziA23x3ySNNrQ|O
Bleibt alles anders|Herbert Grönemeyer|981d|6iypvYusyCzKim5plYzjwO|OR
Wieder alles im Griff|Jürgen Drews|992d|4ePD7yEX2BdgDcHGTzQSOY|P
Einmal nur mit dir alleine sein|Andrea Berg|953d|4RMQ000xcyjg4KvDTlWnFg|P
Jetzt geht's los|Höhner|983d|4YWlvhFSoDKv1ole4u8Bla|P
Kumm loss mer fiere|Höhner|913d|6cnanulD1OBbhEgeIZ5vL8|P
Kölsche Junge bütze joot|Räuber|953d|2UOK6CEk8OMl0bPAww91cX|P
Extreme|Roland Kaiser|983d|2oYv5p4zVz2ENLikDdGRMS|S
Zeit für Engel|Juliane Werding|903d|6p47jbZJRqB3nRLc72BKG8|S`,
100:`One More Time|Daft Punk|001|5F0fiSkDxZL5V3SlnTNhKh|D
Harder, Better, Faster, Stronger|Daft Punk|011|3aOsrnuRxKSgovxUeBxJdp|D
In the End|Linkin Park|001|3tSmXSxaAnU1EPGKa6NytH|R
Numb|Linkin Park|031|1y1sChqjzdNWzwdHQADMrR|R
It's My Life|Bon Jovi|001|0v1XpBHnsbkCn7iJ9Ucr1l|R
Can't Get You Out of My Head|Kylie Minogue|011|7tFW27nkp7HvYwLiShMvC8|OD
Spinning Around|Kylie Minogue|001|0JcgDliDqDac8iOFFRm7tZ|OD
The Real Slim Shady|Eminem|001|3PdiRnD8aIC3ljfqMhq93B|H
Stan|Eminem|001|3UmaczJpikHgJFyBTAJVoz|H
Lose Yourself|Eminem|021|6GkTKjv1XbFVdI2D8vvDPu|H
Fell in Love with a Girl|The White Stripes|012|21Qsj3cMVCx2xF2EVVNbEu|R
Seven Nation Army|The White Stripes|031|3dPQuX8Gs42Y7b454ybpMR|R
Ms. Jackson|OutKast|001|0I3q5fE6wg7LIfHGngUTnV|H
Hey Ya!|OutKast|031|2R9U8R4ZcOoDWg3jjHjQLr|H
Crazy in Love|Beyoncé|031|5IVuqXILoxVWvWEPm82Jxr|OH
Halo|Beyoncé|081|2CvOqDpQIMw69cCzWqr5yr|OH
Single Ladies|Beyoncé|081|557un1HgwYMuqfWGSTmnxw|OH
Mr. Brightside|The Killers|031|003vvx7Niy0yvhvHt4a68B|R
Somebody Told Me|The Killers|042|6PwjJ58I4t7Mae9xfZ9l9v|R
Human|The Killers|081|1sTsuZTdANkiFd7T34H3nb|R
American Idiot|Green Day|041|6nTiIhLmQ3FWhvrGafw2zj|R
Boulevard of Broken Dreams|Green Day|041|0U87auHx1iZTEFcq9KVdmO|R
Clint Eastwood|Gorillaz|011|7yMiX7n9SBvadzox8T5jzT|O
Feel Good Inc.|Gorillaz|051|7jjnoETiZfucu5uJEu9nOa|O
Whenever, Wherever|Shakira|011|0RJWhctsc1G1Hg3Ov2th7x|O
Hips Don't Lie|Shakira|061|3ZFTkvIE7kyPt6Nu3PEa7V|O
Umbrella|Rihanna|071|49FYlytm3dAAraYgpoJZux|OH
Don't Stop the Music|Rihanna|071|1Jo0Zg7XlrA6z0mFTZVdkn|OH
Yellow|Coldplay|001|68JhBRFS4O6ebCQ3S3ukp1|RO
Clocks|Coldplay|021|0BCPKOYdS2jbQ8iyB56Zns|RO
Viva la Vida|Coldplay|081|1mea3bSkSGXuIRvnydlB5b|RO
Just Dance|Lady Gaga|081|2x7MyWybabEz6Y6wvHuwGE|O
Poker Face|Lady Gaga|081|5R8dQOPq8haW94K7mgERlO|O
Bad Romance|Lady Gaga|091|0DyrM4FBYMNZWkSxL8Aj1p|O
Sex on Fire|Kings of Leon|081|5A1FmxbYVRZKy4nc16MAue|R
Use Somebody|Kings of Leon|081|2TYC9SaRhYypUQzB1ZVTG2|R
Where Is the Love?|The Black Eyed Peas|031|30PaDjFpxNIIwb334fnGJa|OH
I Gotta Feeling|The Black Eyed Peas|091|1JEsBoCgrdy4Xmu2E6aSj7|OH
Take Me Out|Franz Ferdinand|041|6ooluO7DiEhI1zmK94nRCM|R
Last Nite|The Strokes|011|3SUusuA9jH1v6PVwtYMbdv|R
Reptilia|The Strokes|032|57Xjny5yNzAcsxnusKmAfA|R
I Bet You Look Good on the Dancefloor|Arctic Monkeys|051|3DQVgcqaP3iSMbaKsd57l5|R
Fluorescent Adolescent|Arctic Monkeys|072|2x8evxqUlF0eRabbW2JBJd|R
Kids|MGMT|072|1jJci4qxiYcOHhQR247rEU|R
Chasing Cars|Snow Patrol|061|5GuZz08qie5efPtqsQFsdT|R
How to Save a Life|The Fray|051|2qf0vKmBPc15RxUKJOUYnz|R
You're Beautiful|James Blunt|041|6GU19qDSbCWw5HKwfYTgVq|O
Bad Day|Daniel Powter|051|4sdWROMGvZie7FyT29Z6NU|O
Rehab|Amy Winehouse|061|1L5tZi0izXsi5Kk5OJf4W0|O
Back to Black|Amy Winehouse|061|30FURVTCpbKyykjSEQzGkH|O
Valerie|Mark Ronson & Amy Winehouse|071|6kopmMZiyLmw7h66uXcXR7|O
Crazy|Gnarls Barkley|061|6o1l9I0faXJN2iqulHrdCQ|OH
Cry Me a River|Justin Timberlake|021|7Lf7oSEVdzZqTA0kEDSlS5|OH
SexyBack|Justin Timberlake|061||OH
Music|Madonna|001|2fzykVsO2Di5jnofUNX3YE|O
Hung Up|Madonna|051|3850dYVgOFIXJh5U4BFEWH|O
Oops!... I Did It Again|Britney Spears|001|1vuvo1kHmgt9IKXGPcBRfI|O
Toxic|Britney Spears|031|26nr9XnFCYWxBTIP7HyWXg|O
Beautiful|Christina Aguilera|021|1FvUDOkmQOJINFQrRQsQBb|O
Complicated|Avril Lavigne|021|6ZHZe46Ch4BhQLRt4l9JUk|RO
Bring Me to Life|Evanescence|031|0COqiPhxzoWICwFCS4eZcp|R
How You Remind Me|Nickelback|011|0vur7myNcfUymUt6mHhNZe|R
Chop Suey!|System of a Down|011|4GIkc2oLkb5jlfbHJXoJpC|R
Toxicity|System of a Down|011|5n6STq2i8W223SFzHoOy8Y|R
Last Resort|Papa Roach|001|4YLI2hVQu66q23ScZKFg47|R
Rollin'|Limp Bizkit|001|6MkcvtLNVh3zTRGKiFU627|R
No One Knows|Queens of the Stone Age|022|6NvRxjfYkkT2SpirAlmsjH|R
Times Like These|Foo Fighters|022|67vYdAAM3oGsEImCRfbtsF|R
The Pretender|Foo Fighters|071|7x8dCjCr0x6x2lXKujYD34|R
By the Way|Red Hot Chili Peppers|021|2t0ZYmVXMR36fchq1Egs2d|R
Can't Stop|Red Hot Chili Peppers|021|4BcS4LomxUnQpzx4hCaJTs|R
Snow (Hey Oh)|Red Hot Chili Peppers|061|2aibwv5hGXSgw7Yru8IYTO|R
Time Is Running Out|Muse|032|0EdMqiKs9LKXhspeQhl4RZ|R
Supermassive Black Hole|Muse|061|3lPr8ghNDBLc2uZovNyLs9|R
Maps|Yeah Yeah Yeahs|032|0hDQV9X1Da5JrwhK8gu86p|R
Wake Up|Arcade Fire|042|6Hmj7SrLRbreLVfVS7mV1S|R
Hoppípolla|Sigur Rós|053|0yQPpUq5BJyqah5m2Q5Stt|R
Such Great Heights|The Postal Service|033|75z2YLg5Lkqf6qL9XOY8tV|O
Young Folks|Peter Bjorn and John|062|4dyx5SzxPPaD8xQIid5Wjj|O
Paper Planes|M.I.A.|072|1lKrkGoVEsc1a4xcllm7S2|HD
D.A.N.C.E.|Justice|072|33yAEqzKXexYM3WlOYtTfQ|D
Satisfaction|Benny Benassi|021|1RgNWesqbOjJ7D2rjc0bMD|D
Call on Me|Eric Prydz|041|6vIzQE1Ik0Pub0BG0OVTkD|D
Love Generation|Bob Sinclar|051|1qKjiKcM5S5dC0zFXeqxyq|D
World, Hold On|Bob Sinclar|061|4pk5rRwrqu5eRruS5KYz1t|D
When Love Takes Over|David Guetta & Kelly Rowland|091|0GWGZA5mxo9nHuSyrj70uo|D
Sexy Bitch|David Guetta & Akon|091|2dGxjfhFXDIUX9h5ImyKkE|D
Lady (Hear Me Tonight)|Modjo|001|70HxNVlYQ0Hi6XqBtPLw80|D
Groovejet|Spiller|001|7BDFu1LVCAe0yZDWcF5d7P|D
It Wasn't Me|Shaggy|001|1jYLxHGMyi3dpUSVeNREYT|OH
Get Ur Freak On|Missy Elliott|011|238GXYht6FL9oYT5tsT3Cc|H
In da Club|50 Cent|031|3deUegCTzY5SH15lFlTbUP|H
Candy Shop|50 Cent|051|27YQex3TDHS8qGtP0xNHCW|H
Drop It Like It's Hot|Snoop Dogg|041|18UhvUi9FjHtoTgnqX7kbl|H
Yeah!|Usher|041||H
Gold Digger|Kanye West|051|1PS1QMdUqOal0ai3Gt7sDQ|H
Stronger|Kanye West|071|0j2T0R9dR9qdJYsB7ciXhf|H
99 Problems|Jay-Z|031|6yKZMP0N14EGzzvzVAT09I|H
Empire State of Mind|Jay-Z & Alicia Keys|091|2igwFfvr1OAGX9SKDCPBwO|H
Family Affair|Mary J. Blige|011|0GcJss4BPdpBqyxsSnSkl0|H
Fallin'|Alicia Keys|011|5OrLDba5EFrXE3Vg3ChLMK|H
No One|Alicia Keys|071|6IwKcFdiRQZOWeYNhUiWIv|H
Milkshake|Kelis|031|2qeWQQBJzzelDIBtCginUy|H
Hot in Herre|Nelly|021|5FLctoy4mpCxLJ1QPneTOV|H
Dilemma|Nelly & Kelly Rowland|021|18vdhCWxqPohnPwicDi3Xr|H
Get Busy|Sean Paul|021|287NMNikZezvQLEQgvqFZz|H
Temperature|Sean Paul|051|2hoZXXE2F3zRK84h9AKhsG|H
I'm Like a Bird|Nelly Furtado|001|4sUoWHVnJl8z3t4zdqf6xB|OH
Promiscuous|Nelly Furtado|061|2gam98EZKrF9XuOkU13ApN|OH
Don't Cha|The Pussycat Dolls|051|43S3OiJfUyM0K2htdfoMWq|OH
Grace Kelly|Mika|071|2TdDRjNiF1HuRvnclprnce|O
I'm Yours|Jason Mraz|081|08rQ80583Alesr2BMMAVfQ|O
I Kissed a Girl|Katy Perry|081|25ZttbpeUKDOm3aghD2oBJ|O
Hot n Cold|Katy Perry|081|1ulXmqjktxSdrdT1bzc69H|O
Love Story|Taylor Swift|081|7bad461siaxECNlaYsmIo6|O
Dragostea din tei|O-Zone|031|7xMVArjnuRY2QBoSsnSzoG|OD
Aserejé (The Ketchup Song)|Las Ketchup|021|6UEfyhyfhYQsyipxOd95Ie|OP
All the Things She Said|t.A.T.u.|021|4MzUa7xZpngm09mucmvE0e|O
Daylight in Your Eyes|No Angels|011|07PFC8QHsm3mql76jDucwH|O
Teenage Dirtbag|Wheatus|001|1qUSuqmlhQan3FzguCZS4j|R
In the Shadows|The Rasmus|031|1OeyswAyut7QecTxi3Lx4V|R
Fireflies|Owl City|091|7zZV0st7iiQSz5Rlarl77U|O
Sweet Disposition|The Temper Trap|082|6bUAaVkmBr9xrsWkeTLu03|RO
This Is the Life|Amy Macdonald|071|3AI7ca5RpYLyqaVgU7K1AP|O
Alors on danse|Stromae|091|43JISVTJzdk9bvVyEpiOMt|OD
Allein, allein|Polarkreis 18|081|4HyJ1VGNu3IszMV0sTsqKP|OD
Hey Baby|DJ Ötzi|001|5ANyqV45gVeupuvUA6qsEn|P
Mensch|Herbert Grönemeyer|021d|1hwVhWOZKSHttZcTDjjSGs|RO
Der Weg|Herbert Grönemeyer|021d|2PipSitXiPzfQb3BLNJbqo|RO
Zeit, dass sich was dreht|Herbert Grönemeyer|061d||RO
Ein Kompliment|Sportfreunde Stiller|021d|5QRkWkMabF6HJmQQm2HBVX|RO
'54, '74, '90, 2006|Sportfreunde Stiller|061d|5UVXLUq8m3CnehQ283wkrv|RO
Perfekte Welle|Juli|041d|2LV5joNDrsyuXEh4FBARVK|RO
Geile Zeit|Juli|041d|6KPxFVnxyQpPzbDw4kc3S1|RO
Durch den Monsun|Tokio Hotel|051d|41YOS7VuxHEEwYHLfa7VWM|RO
Schrei|Tokio Hotel|051d|2pDWSaSCabqy9Laj3UMlpn|RO
Guten Tag|Wir sind Helden|022d|5YVAa5A1w987AIeCn6I0UI|RO
Müssen nur wollen|Wir sind Helden|032d|1e79l5iRNvf4q9YXjt1Mn8|RO
Nur ein Wort|Wir sind Helden|051d|4hYinIaRxdaoEFSQni6K6I|RO
Alles neu|Peter Fox|081d|5hqxBvQJ3XJDSbxT9vyyqA|OH
Haus am See|Peter Fox|081d|7A4KdLy1DXOOC5fhIdDuHz|OH
Schwarz zu Blau|Peter Fox|082d|1Fjz0ME9pzk553wH86m3ZZ|OH
Dickes B|Seeed|011d||OH
Ding|Seeed|051d|5LH1z4ma2TN2aVeESXthj9|OH
Symphonie|Silbermond|041d|0JpvWQpfc6AxT9ZwbOcpgF|RO
Das Beste|Silbermond|061d|3FEhbAkm1Dy21UvhbYhFM3|RO
Irgendwas bleibt|Silbermond|091d||RO
Sonne|Rammstein|011d|4w3R0GZ2rScJMKlgPJzHRq|R
Amerika|Rammstein|041d|33ayEZDfgARpadIdqo87JQ|R
Mein Teil|Rammstein|042d|2OQRceDfxBfmwTEmNOSpFq|R
Manchmal haben Frauen...|Die Ärzte|001d|7mSIm0LzfRp4P8OxtJfwdA|R
Junge|Die Ärzte|071d|10waMsh44ojvTwXAIy213n|R
Steh auf, wenn du am Boden bist|Die Toten Hosen|021d|2xSTNXJaxrZSw536qlCr34|R
Ich kenne nichts|Xavier Naidoo & RZA|031d|6xEvxAF4UJIVsmcf2DZqog|H
Dieser Weg|Xavier Naidoo|051d|1DyfnnqGAUhvmwt3AsQFxL|OH
Schwule Mädchen|Fettes Brot|011d|2MEm4ydaYLfXcS0RwocAu4|H
Emanuela|Fettes Brot|051d|6MKo8Y901o7FYfWYIDYOZa|H
Türlich, türlich (sicher, Dicker)|Das Bo|001d|0zv3f19rNhmZhNmNA2xJsF|H
Mein Block|Sido|041d|4T1tVhQahmAOvTF65lKq4o|H
Fuffies im Club|Sido|042d|1A0b0yR0quuBByKQzASAvf|H
Troy|Die Fantastischen Vier|041d|6QRng4ZFJxeRnjcnquKlx2|H
Einfach sein|Die Fantastischen Vier & Herbert Grönemeyer|071d|25fSI3ShqlaA6f9QXAzPAp|H
Du erinnerst mich an Liebe|Ich + Ich|051d||O
Vom selben Stern|Ich + Ich|071d|4kCYJigsNQJqs6kpMSlsmL|O
Stark|Ich + Ich|071d||O
Ab in den Süden|Buddy|011d|6zSEu0x4Mw4rIzBSEaxsNS|P
Viva Colonia|Höhner|031d||P
Ein Stern (…der deinen Namen trägt)|DJ Ötzi & Nik P.|071d|5SJMWWAzyQ5K3eoy0Vt4Pb|Pk
Superjeilezick|Brings|011d|4rSj0fQAfrDVz7WSEYOOEK|P
Wadde hadde dudde da?|Stefan Raab|001d|0h2NqULt32GOvyAnpf8wiE|OP
Bon Voyage|Deichkind & Nina|001d||HD
Limit|Deichkind|023d|3A4v11PmTePBqKJQTQw6KB|HD
Remmidemmi (Yippie Yippie Yeah)|Deichkind|061d|31sD77U64ym70wYEMpnSrQ|HD
Landungsbrücken raus|kettcar|023d|3RHaMwcMM8rL1pkI2DtCNC|RO
Kein Zurück|Wolfsheim|031d|5NGsvd9Wf6fzu3Dux4DQAu|OD
Du hast den schönsten Arsch der Welt|Alex C.|071d|4ltpEffX5XJa8kqH8bqWna|P
Hungriges Herz|MIA.|042d|6RB1fEznHzr1TITfnnyitI|RO
Tanz der Moleküle|MIA.|061d|1mp5PVgUpnHflPu9URvsCk|RO
Wer Liebe lebt|Michelle|011d|5WdTGzY1QfvqDXlyI2TzSQ|S
Du hast mich tausendmal belogen|Andrea Berg|011d|65wKbNqjUTmdyk47Z31Czm|S
Burger Dance|DJ Ötzi|032d||P
Orange trägt nur die Müllabfuhr|Mickie Krause|081d||P
Reiß die Hütte ab|Mickie Krause|022d|1t5EDeT8kQPVV5yaqmWW5n|P
Finger im Po, Mexiko|Mickie Krause|031d||P
Ich bau dir ein Schloss|Jürgen Drews|061d||P
Joana (Du geile Sau)|Peter Wackel|081d||P
Ladioo|Peter Wackel|052d|1bl4IBzZ09IlhKlPkd75da|P
Die Nacht von Freitag auf Montag|Peter Wackel|082d||P
Kenn nicht deinen Namen|Peter Wackel|092d||P
Du hast die Haare schön|Tim Toupet|051d||P
So ein schöner Tag (Fliegerlied)|Tim Toupet|081d||P
Das rote Pferd|Markus Becker|071d|0Whnh7jgl5cw2ocIYtmjAZ|P
Sie liebt den DJ|Michael Wendler|071d||P
Wenn nicht jetzt, wann dann?|Höhner|051d|7KLAGVz3Zev8VPuJFOVsrO|P
1000 Träume weit (Tornerò)|Antonia aus Tirol|081d|7cJyrW1iUXfBBlv61kZHLJ|P
Cowboy und Indianer|Olaf Henning|001d|1X7oVJetewHqXxQknC8cID|P
Ich will immer wieder... dieses Fieber spür'n|Helene Fischer|091d|4tNe0UNkAg2vvN1n07IDfF|P
Die Hölle morgen früh|Helene Fischer|092d||P
Das geht ab|Die Atzen|091d||P
Country Roads|Hermes House Band|011|7sMRFJShEt438JHBmFU0VX|P
Live Is Life|Hermes House Band & DJ Ötzi|022|5G9XndWwBVWO7QL16m17Rm|P
Que Sera, Sera|Hermes House Band|013|1My85muK3n4TTWwngMP7dQ|P
Que si, que no|Jody Bernal|003|4anJz7a0kY7fYFhe6iLELo|P
Schwarze Natascha|Jürgen Renfordt|063d||P
Herzlich willkommen im Sommer|Anna-Maria Zimmermann|093d||P
Diese Nacht ist jede Sünde wert|Andrea Berg|012d||P
Du kannst noch nicht mal richtig lügen|Andrea Berg|072d||P
Wir sagen Dankeschön|Die Flippers|093d||P
Lebt denn dr alte Holzmichl noch|De Randfichten|031d|52JnMecfJyKr6x0kGNRoKZ|P
Bodies|Drowning Pool|012|7CpbhqKUedOIrcvc94p60Y|R
Down with the Sickness|Disturbed|002|5Bk1ArPcnMgeQzSqLjqaSW|R
B.Y.O.B.|System of a Down|051|0EYOdF5FCkgOJJla8DI2Md|R
One Step Closer|Linkin Park|001|61fUybL3XS40gcffnnNPoX|R
What I've Done|Linkin Park|071|2Uvaa3IEPU7iue2cVXsMxf|R
Duality|Slipknot|041|4cpOvpvvx1upv0HDyZKVQJ|R
Psychosocial|Slipknot|082|3RAFcUBrCNaboRXoP3S5t1|R
Through Glass|Stone Sour|062|5NeIONQWJ25uPylJBJiO4c|R
Best of You|Foo Fighters|051|5FZxsHWIvUsmSK1IAvm2pp|R
Uprising|Muse|091|4VqPOruhp5EdPBeR92t6lQ|R
Knights of Cydonia|Muse|061|7ouMYWpwJ422jRcDASZB7P|R
Welcome to the Black Parade|My Chemical Romance|061|5wQnmLuC1W7ATsArWACrgW|R
Sugar, We're Goin Down|Fall Out Boy|051|5h1Dfnx9YI3A3lCrTyVbuP|R
I Write Sins Not Tragedies|Panic! at the Disco|051|5cY8y2XgOfkAh4kSWLFKkz|R
Misery Business|Paramore|071|3l9CW99AHtExIRV4hW2N5m|R
Go with the Flow|Queens of the Stone Age|022|45DElIx0dXqUH4A88yQFdE|R
Are You Gonna Be My Girl|Jet|031|305WCRhhS10XUcH6AEwZk6|R
I Believe in a Thing Called Love|The Darkness|031|4SIpk9mEOQaikK3f8xspc2|R
Hash Pipe|Weezer|012|2mPMFJvQ0v27gVqe5b6nDn|R
Lasse redn|Die Ärzte|081d|6vJ4egoPoiPKUyohVOfVHC|R
Deine Schuld|Die Ärzte|031d|0GT9OI4Fot0TKzsUsO7SVA|R
Ich will|Rammstein|011d|3X0K6fII7VIwL1URPrp8Ko|R
Feuer frei!|Rammstein|011d|73JZKk0nb1WOUmh1Eo3Unc|R
Mutter|Rammstein|012d|7jfZybgHr6yzp4iuMS2K8u|R
Schwarz-Weiß|Madsen|053d||R
Du schreibst Geschichte|Madsen|062d|7xEMiARPodjJLd83LBw8SQ|R
Without Me|Eminem|021|3Q0kSmKpkffn4aWkYkWwet|H
P.I.M.P.|50 Cent|031|3G0yz3DZn3lfraledmBCT0|H
X Gon' Give It to Ya|DMX|021|7446HuAUfcAMtUWZNTUzzC|H
Jesus Walks|Kanye West|041|5g1vtHqi9uV7xtYeCcFOBx|H
Heartless|Kanye West|081|4EWCNWgDS8707fNSZ1oaA5|H
Work It|Missy Elliott|021|5mIc4LNbGSKVgQQdoJMlhT|H
Ms. New Booty|Bubba Sparxxx|053||H
Low|Flo Rida & T-Pain|071|0gvjb79B1kyKJo0twCtyro|H
Lollipop|Lil Wayne|081||H
A Milli|Lil Wayne|082|3uqinR4FCjLv28bkrTdNX5|H
My Boo|Usher & Alicia Keys|041|68vgtRHr7iZHpzGpon6Jlo|H
Pop, Lock & Drop It|Huey|063|19UUPNx5jccGgQ2GCIZkww|H
Wo sind die Drogen|Sido|043d||H
Hey du!|Sido|092d|2SOimocBwo8MH6KKPlwi7x|H
Westberlin Maskulin|Kool Savas|003d||H
King of Rap|Kool Savas|002d||H
Der Beweis|Kool Savas|053d||H
Und dann kam Punch|Kool Savas & Lumidee|083d||H
Von der Skyline zum Bordstein zurück|Bushido|061d|37nyrmQ91H0clFNmGFT7A6|H
Für immer jung|Bushido & Karel Gott|081d|3tv1DRqL9KRuIUawu6eYG0|H
Alles verloren|Bushido|073d|3jVFJysIJYrv3K2OFvAZFS|H
Nie wieder|Bushido|032d|0YfUBe2coY1jkDfbMxYefs|H
Du bist|Azad|063d||H
Prison Break Anthem|Azad & Adel Tawil|072d||H
Wahre Liebe|Eko Fresh|043d||H
Blauer Samt|Torch|003d||H
Bei dir sind die Engel|Curse|053d||H
Rockstars|Peter Fox|083d||HO
Around the World (La La La La La)|ATC|001|0G3QUOiO76VZ93CjaBxDIY|D
Adagio for Strings|Tiësto|052|61ZYxapcmBvN0TaxXHVFoF|D
Traffic|Tiësto|032|5F44X4v6tRdzqoGTMKTalO|D
Exploration of Space|Cosmic Gate|012|0P2sfcfRD0lWw4b8eXegmR|D
Fire Wire|Cosmic Gate|012|3Wj2bla9BKs0tcbmpq1p71|D
Nothing but You|Paul van Dyk|033||D
Ecstasy|ATB|043|0wYVNC09iLBVIqHB07Hckt|D
Nessaja|Scooter|021|6OuR19weB56ZYqqDAuXHbG|D
Maria (I Like It Loud)|Scooter|031|6GBR1JXmkbzF7iweHaSdtP|D
The Logical Song|Scooter|011|47joQhNMBDqQmyzKZbcuCf|D
Weekend!|Scooter|032|5vElwrGUUopGyuI76BC5yx|D
One (Always Hardcore)|Scooter|042|2c0uWMyR2X5VKFv84192sM|D
Da Hype|Junior Jack|033|5i2sFsivPtuABXOVeC0Epk|D
Cartoon Heroes|Aqua|002|7vJgjjXD9spt5fgaSPox9z|DO
Galvanize|The Chemical Brothers|051|4bz7uB4edifWKJXSDxwHcs|D
Where's Your Head At|Basement Jaxx|011|3cJh89D0za2SW705fNBo3b|D
Romeo|Basement Jaxx|012|4tI7eIbEUfInHS3sxfqkkr|D
Omen|The Prodigy|092|144adL7pGHEWRwute2wxzZ|D
Aerodynamic|Daft Punk|012|3H3cOQ6LBLSvmcaV7QkZEu|D
Robot Rock|Daft Punk|052|7LL40F6YdZgeiQ6en1c7Lk|D
Silver Screen Shower Scene|Felix da Housecat|013|4pLQGLLDP7gC5UQKyLeic6|D
Sandcastles|Dennis Ferrer|063||D
Hey Hey|Dennis Ferrer|093|2NaRHscQkcVbro7Ys4FP2k|D
Exceeder|Mason|063|4AWdSK8HWz7CCes2dBapGa|D
Put Your Hands Up for Detroit|Fedde Le Grand|061|2fyOK07P2xI1lcavjjx0fC|D
Yeah Yeah|Bodyrox & Luciana|062||D
Pjanoo|Eric Prydz|081|0xXfG13aA486OBoKij2LjD|D
Infinity 2008|Guru Josh Project|081|3aQz0z86zrKjd1mcZlonxE|D
Evacuate the Dancefloor|Cascada|091|0jDWRUbxSn8zQlwFbeLHwo|D
Everytime We Touch|Cascada|051|2iA1MTr7YGg2lSu7XISiJR|D
Bad Boy|Cascada|042|0IeJGBUMeaHdB42MII7wvL|D
Now You're Gone|Basshunter|071|5Nr1ZcH9PGTiQdGl9HCCS1|D
Boten Anna|Basshunter|062|1Y73xpxMMWInxiAHG6INCK|D
All I Ever Wanted|Basshunter|082|2PTvik6EqPAIYOclAB3SU8|D
Castles in the Sky|Ian Van Dahl|002|09OLxBFSgwM7cKz36LI5T8|D
Heaven|DJ Sammy & Yanou|011|4xoBVkIDBEIDMSD1yA5kF0|D
Listen to Your Heart|D.H.T.|042||D
Superstylin'|Groove Armada|012|6uim72070pyzpRaZalqj1s|D
Rapture|iiO|012|1XcnQa9Nmq4YF8jv5RzBYs|D
At Night|Shakedown|013|1NGuqg5UTiFi8pqv8R8mzl|D
Shiny Disco Balls|Who Da Funk|023||D
The World Is Mine|David Guetta|042||D
Love Don't Let Me Go|David Guetta|021|6RCpUWL7aBzH3SnbzkNKM2|D
Memories|David Guetta & Kid Cudi|091|4GU8RwmY62QxX0XG0t1hbH|D
Acceptable in the 80s|Calvin Harris|072|6x2xqg5fQNu9dNCXu83ezE|D
Sky and Sand|Paul Kalkbrenner & Fritz Kalkbrenner|091|3ZSqMer9RLSglvi18bWXYV|D
Aaron|Paul Kalkbrenner|083|3Hz95hAWqdsk1801kiR5yv|D
Rock DJ|Robbie Williams|001|4pbyDPjFgfPqFTcIMC8xpK|O
Feel|Robbie Williams|021|2Ms33RTRCT6gArrpcrPxmo|O
Bye Bye Bye|*NSYNC|001|62bOmKYxYg7dhrC6gH9vFn|O
Family Portrait|P!nk|011|6VD5vEK2wVfTG7q84pJ6EO|O
Get the Party Started|P!nk|011|2u1hMwcB9TwziV6P7jdyxX|O
So What|P!nk|081|49KhRYxcukqBtmeSy44s2B|O
Since U Been Gone|Kelly Clarkson|041|6bHfdV6JWdB9HxBs4yqz50|O
Unwritten|Natasha Bedingfield|041|5x45ULRgVLL68exMoRCcGt|O
Bleeding Love|Leona Lewis|071|1zOOvgBzwGtXXr8rmbZA00|O
Smile|Lily Allen|061|4OMMahpXHKLhnAoCNhxwys|O
Mercy|Duffy|081|69FtgMJrR2lfsBR97JSp4d|O
Paparazzi|Lady Gaga|081|7Hqig8kp32q2Ire3ECQvWM|O
Fairytale|Alexander Rybak|091|6NgYIETQ8U72CVfkzYhK30|O
Liebe ist|Nena|051d||OR
Demo (Letzter Tag)|Herbert Grönemeyer|023d|7wrk9vlDyvxx4nbKf3ywXH|OR
Für dich|Yvonne Catterfeld|031d|3QYi6nQ5sDi4eNh0DHZujh|O
Bilder von dir|Laith Al-Deen|001d|23t7gG7rKSddYrU3zaMv0S|O
Chicago|Clueso|062d||O
Gewinner|Clueso|082d||O
So soll es bleiben|Ich + Ich|081d||O
Krieger des Lichts|Silbermond|091d||OR
Dieses Leben|Juli|061d|11SyqfaS3MpSzhSonrOT8m|OR
Von hier an blind|Wir sind Helden|052d|6XYydpbZMrgQbZdv5J31oU|OR
Denkmal|Wir sind Helden|031d|58zHoX9U5VlSXLUUmWTfe2|OR
Wie soll ein Mensch das ertragen|Philipp Poisel|082d|5BLPBtjnKTwIEAHzbignsX|O
Amoi seg' ma uns wieder|Andreas Gabalier|091d|1s9Iij8FwCbeyxDCBdlz9P|P
Laudato si|Mickie Krause|062d|3h4jL4hqU88LWJYuv5zq7R|P
Nina|Michael Wendler|083d|65gzwi4DtcIwCJmSd74FuH|P
Wenn alle Stricke reißen|Michael Wendler|053d|3DzRQwDRnQOuZayX62U9uv|P
Echolot|Michael Wendler|083d|6lXGbcwR3ApzJlivltjolp|P
Mitten im Paradies|Helene Fischer|073d|6D3W3XSzzQWtB5gnPq65MF|P
Lass mich in dein Leben|Helene Fischer|083d|4CgQDsfYpO1lmZVvJXzuss|P
Tango Amore|Andrea Berg|013d|0Qx01PVuXImRDqSxr9ZImu|P
Poppe, Kaate, Danze|Brings|033d|5FqzgZGAo9XK79jA8nkm0q|P
Halleluja|Brings|093d|1WycmGCId2uTQr1xB7Qbl0|P
Su lang mer noch am Lääve sin|Brings|043d|55aE2SLsS7zrbmCSdUkCZa|P
Nur nicht aus Liebe weinen|Brings|073d|4N7OqQ2TbdYEia0jHFanR1|P
Schön ist das Leben|Paveier|073d|5oYqPxbFmZLzNe6cNNzKiq|P`,
110:`Rolling in the Deep|Adele|101|4OSBTYWVwsQhGLF9NHvIbR|O
Someone Like You|Adele|111|1zwMYTA5nlNjZxYrvBB2pV|O
Hello|Adele|151|62PaSfnXSMyLshYJrlTuL3|O
Waka Waka|Shakira|101|2Cd9iWfcOpGDHLz6tVA3G4|O
Party Rock Anthem|LMFAO|111|0IkKz2J93C94Ei4BvDop7P|OD
Somebody That I Used to Know|Gotye & Kimbra|111|6md4w95cnKaW64JyEQ3A0L|O
Gangnam Style|PSY|121|4htXSyLAH1wcHuLA5PKHSk|OD
Get Lucky|Daft Punk & Pharrell Williams|131|2olIQt0rL0hOHau1SJ4xf2|O
Levels|Avicii|111|5PQAcF9NYoY1Vz5cXOoJeC|D
Wake Me Up|Avicii|131|3xNvgP5eZ49TIhcpCe28pu|D
Happy|Pharrell Williams|131|1j8tiOfpmZgrIfAyzFjWhg|O
Take Me to Church|Hozier|131|70LrxJ5u19umvrXbC19g20|RO
Uptown Funk|Mark Ronson & Bruno Mars|141|4rmFRTmHa2bWUmMLIRVEXQ|O
Thinking Out Loud|Ed Sheeran|141|1Slwb6dOYkBlWal1PGtnNg|O
Shape of You|Ed Sheeran|171|4UEsbE0UNk8zSITVqpBv75|O
Perfect|Ed Sheeran|171|5AB3nTPd60VTqLc2Znp211|O
Despacito|Luis Fonsi & Daddy Yankee|171|5AgTL2WmiCvoObA8fpncKs|O
Shallow|Lady Gaga & Bradley Cooper|181|2VxeLyX666F8uXCJ0dZF8B|O
Born This Way|Lady Gaga|111|6aDi4gOE2Cfc6ecynvP81R|O
when the party's over|Billie Eilish|182|43zdsphuZLzwA9k4DJhU0I|O
bury a friend|Billie Eilish|192|4SSnFejRGlZikf02HLewEF|O
bad guy|Billie Eilish|191|0VhWxlNhoNVeb8dlSFFY7h|O
Can't Feel My Face|The Weeknd|151|4rHBmOymwElojWx8p3XEq3|OH
Starboy|The Weeknd & Daft Punk|161|38JOdzBE9kPj5UhKtqIIqQ|OH
Blinding Lights|The Weeknd|191|0kPmcPPkjoyfLhUwHLWrk0|OH
Green Light|Lorde|172|5Wn0mCHOPH6TbbWoNIG3BU|O
Video Games|Lana Del Rey|111|10oqbIucXeoJOaH99fKfXh|O
Summertime Sadness|Lana Del Rey|121|0B4jcZKVz3jb0rhivYq54d|O
Pumped Up Kicks|Foster the People|101|6RKhJKl16trMCpKRMK0FHa|RO
Shake It Out|Florence + The Machine|112|24oq4fE50lbFOCoHIBKcor|RO
Little Talks|Of Monsters and Men|111|3a2tuvXCHbW5nuUckuHkKT|RO
Ho Hey|The Lumineers|121|1K3LRUEcUz5FMtPYyg0F45|RO
I Will Wait|Mumford & Sons|121|4kbYevkszYmMhoQcwnR7cZ|RO
Midnight City|M83|111|1eyzqe2QqGZUmfcPZtrIyt|D
Feels Like We Only Go Backwards|Tame Impala|122|0LtOwyZoSNZKJWHqjzADpW|R
The Less I Know the Better|Tame Impala|151|6K4t31amVTZDgR3sKmwUJJ|R
R U Mine?|Arctic Monkeys|122|2AT8iROs4FQueDv2c8q2KE|R
Do I Wanna Know?|Arctic Monkeys|131|5FVd6KXrgO9B3JPmC8OPst|R
Why'd You Only Call Me When You're High?|Arctic Monkeys|131|086myS9r57YsLbJpU0TgK9|R
Radioactive|Imagine Dragons|121|62yJjFtgkhUrXktIoSjgP2|RO
Demons|Imagine Dragons|121|1Ntj0hZfncXCQ5hij7igIE|RO
Believer|Imagine Dragons|171|0Xk3DdaHhugSv35OS6yBOj|RO
Counting Stars|OneRepublic|131|6sy3LkhNFjJWlaeSMNwQ62|RO
Riptide|Vance Joy|131|3R1Xa7LkesYpNI3v6fslKi|O
Let Her Go|Passenger|121|1KxwZYyzWNyZSRyErj2ojT|O
Stolen Dance|Milky Chance|131|0ZfByLXCeKchuj7zi1CJ0S|OD
Budapest|George Ezra|131|48gsLPdOUEDjr7P8Wvykne|O
Shotgun|George Ezra|181|4ofwffwvvnbSkrMSCKQDaC|O
Stressed Out|Twenty One Pilots|151|0lAB2lC6h4YhBIdkYYbpQH|RO
Ride|Twenty One Pilots|151|2Z8WuEywRWYTKe1NybPQEW|RO
Heathens|Twenty One Pilots|161|4JpyiVLXZMX1JocLO4MQiu|RO
Sorry|Justin Bieber|151|0JBq4P9Jpp37F1PteCgGL1|O
Love Yourself|Justin Bieber|151|1f8zcJPvJKvxAOjEqM0pyc|O
Firework|Katy Perry|101|2nUYA5xoOp0d3dNwG9bRep|O
Roar|Katy Perry|131|6F5c58TMEs1byxUstkzVeM|O
Shake It Off|Taylor Swift|141|1kKlhuQE0HXp1IwBRpaH2P|O
Blank Space|Taylor Swift|141|2ls70nUDfjzm1lSRDuKxmw|O
Look What You Made Me Do|Taylor Swift|171|1JbR9RDP3ogVNEWFgNXAjh|O
Wrecking Ball|Miley Cyrus|131|2vwlzO0Qp8kfEtzTsCXfyE|O
Call Me Maybe|Carly Rae Jepsen|111|0m6Xc4rxUdmEvBkVaAMrnp|O
Titanium|David Guetta & Sia|111|4OQfIweaFWNTT5NkJ04txq|D
Chandelier|Sia|141|5a8AFKfx0vuiepeyiHgH7O|O
Cheap Thrills|Sia|151|5QdHCXznWUKcKpUmU7Gguz|O
We Found Love|Rihanna & Calvin Harris|111|1zv3WFUbZ5vPxFq9I2jAU1|D
Diamonds|Rihanna|121|1YsVAWHMXM8kWkoNgNyRmW|OH
Work|Rihanna & Drake|161|72TFWvU3wUYdUuxejTTIzt|OH
Moves Like Jagger|Maroon 5 & Christina Aguilera|111|1r299qCKBLgUS9XJ9m1kEx|O
Sugar|Maroon 5|141|78Yxsdi1JiwLDsU7TWHezw|O
Just the Way You Are|Bruno Mars|101|7BqBn9nzAq8spo5e7cZ0dJ|O
Grenade|Bruno Mars|101|2tJulUYLDKOg9XrtVkMgcJ|O
Locked Out of Heaven|Bruno Mars|121|5g7sDjBhZ4I3gcFIpkrLuI|O
Stay with Me|Sam Smith|141|5Nm9ERjJZ5oyfXZTECKmRt|O
All of Me|John Legend|131|3U4isOIWM3VvDubwSI3y7a|O
Hotline Bling|Drake|151|0PVLrYwxpQQts9CvEXLcWx|H
One Dance|Drake|161|1zi7xx7UVEFkmKfv06H8x0|H
God's Plan|Drake|181|5t9KtCfnu8wQui1G6IqqBR|H
Alright|Kendrick Lamar|151|72yHa0Zcman8jBILFZHnpG|H
HUMBLE.|Kendrick Lamar|171|131OLY5J8XyfGuSjXRiTRM|H
Redbone|Childish Gambino|161|0WtDGnWL2KrMCk0mI1Gpwz|H
This Is America|Childish Gambino|181|0b9oOr2ZgvyQu88wzixux9|H
Old Town Road|Lil Nas X|181|0F7FA14euOIX8KcbEturGH|H
SICKO MODE|Travis Scott|181|1YfBk0pJhG9JHV5Ni60IDZ|H
Black Skinhead|Kanye West|132|722tgOgdIbNe3BEyLnejw4|H
Can't Hold Us|Macklemore & Ryan Lewis|111||H
Thrift Shop|Macklemore & Ryan Lewis|121||H
Formation|Beyoncé|161|6g0Orsxv6glTJCt4cHsRsQ|OH
Dance Monkey|Tones and I|191|1rgnBhdG2JDFTbYkYRZAku|O
Someone You Loved|Lewis Capaldi|181|0vGWBo1b6KyE9klUQfxqwJ|O
New Rules|Dua Lipa|171|2xJCMIJfcNYDc5iR0sAm2O|OD
Don't Start Now|Dua Lipa|191|1AVtceapuF36oZqI9gzp0o|OD
Rather Be|Clean Bandit & Jess Glynne|141|1lAKLySXhlyAg0bgqmaIS1|D
Latch|Disclosure & Sam Smith|122|4kTBakk3h2S678cajDcVTw|D
Waves|Mr. Probz|131|3s8GJ1A9ujxsKcLaJ2wY7Q|D
Lean On|Major Lazer & DJ Snake|151|2YWjW3wwQIBLNhxWKBQd16|D
Are You with Me|Lost Frequencies|141|39QlSLkqq5shnpAXchT9sI|D
Animals|Martin Garrix|131|1xMLthTaWJieT9YGV1hyS5|D
Faded|Alan Walker|151|7gHs73wELdeycvS48JfIos|D
Bangarang|Skrillex|111||D
We Are Young|fun.|111||O
Chocolate|The 1975|132|0IwP4xY3wS0uiGxgqGXgIN|RO
Somebody Else|The 1975|162|5hc71nKsUgtwQ3z52KEKQk|RO
Papaoutai|Stromae|131|1QFw2xxyQtgKjlrMCEqsNj|OD
Dernière danse|Indila|131|4GCfdrH7k3AwbK9uREy3oX|O
Havana|Camila Cabello|171||O
Señorita|Shawn Mendes & Camila Cabello|191|3BVgrFWuH01GmCUy9Y2EE8|O
Truth Hurts|Lizzo|171|4JazDcr295JjClPNnks5WL|H
Bodak Yellow|Cardi B|171|6KBYefIoo7KydImq1uUQlL|H
Blurred Lines|Robin Thicke|131|0n4bITAu0Y0nigrz3MFJMb|O
Harlem Shake|Baauer|121|01XFgRZfZI7oBagNf1Loml|D
The Fox|Ylvis|131|5HOpkTTVcmZHnthgyxrIL8|O
Satellite|Lena|101|5crnDMLEwzPEVGWJuwwBbT|O
Tage wie diese|Die Toten Hosen|121d|2lYsCjTvXIHOqT8xSbK2jq|R
Altes Fieber|Die Toten Hosen|122d|1qPea3SGgcs2ODFweqK7hP|R
Atemlos durch die Nacht|Helene Fischer|131d|6LDU2T51bkpCdaG08o5lrS|Pk
Auf uns|Andreas Bourani|141d|6dXt4t5jgySnVTeTpT4C0l|O
Au revoir|Mark Forster & Sido|141d|2otutGHGVRDvyPtYQrjje1|OH
Chöre|Mark Forster|161d|4ZPXuHp219ujq6QJ9oqteR|O
80 Millionen|Max Giesinger|161d|2ladamWCFAfQbgIIdkewAx|O
Wenn sie tanzt|Max Giesinger|161d|2yEPMTjt6Jp7yS9zh12ZHb|O
Cordula Grün|Josh.|181d|483ykNWhSQXYprueXUMNeo|OP
Roller|Apache 207|191d|6hw1Sy9wZ8UCxYGdpKrU6M|H
Kein Problem|Apache 207|191d|3Zigq1lfHmFRlyoRrh9k2s|H
Easy|Cro|111d|063ltSmgXNffmgYxippeke|H
Einmal um die Welt|Cro|121d|7qiUjLVo6zLj8WmxPMqoXD|H
Traum|Cro|141d|6Mw1NYkSkqrX1HtzDdTdAZ|H
Lila Wolken|Marteria, Yasha & Miss Platnum|121d||H
Kids (2 Finger an den Kopf)|Marteria|131d|4PjjziBmNH1Iar6GhDRl9t|H
Geboren um zu leben|Unheilig|101d|1VU8t2MpJRLG5iFEIxqq7z|RO
Bilder im Kopf|Sido|121d|3AzVdNe7tCYbjjRzQyVLbN|H
Astronaut|Sido & Andreas Bourani|151d|0pQr5WsobmdZHnuObT0sc2|H
Lieblingsmensch|Namika|151d|6oHDvarQSp0mf5AD1SyNH0|O
Je ne parle pas français|Namika|181d|4eJqzRN15DabYK4byfWghD|O
Augenbling|Seeed|121d|4eT8TcG3KKlprFcYePA9gw|OH
Leider geil|Deichkind|121d||HD
Bück dich hoch|Deichkind|122d|1fARWKNn6zOhHoxDRX2gq8|HD
Like mich am Arsch|Deichkind|152d|5WsrGp3sAI4OIZFMt8ijri|HD
Wolke 4|Philipp Dittberner & Marv|141d|5RfxjgQMne0dRNiORcLtMg|O
Lieder|Adel Tawil|131d|2ZoO0uLQRp2WhTlyIH8PJf|O
Ist da jemand|Adel Tawil|171d|5JOWt9Yhx9JjUJpttz1Uxp|O
Musik sein|Wincent Weiss|161d|00ZoztotP7jEoezTPNMjvm|O
Feuerwerk|Wincent Weiss|171d|3GRoxbBauU8Ui1zUJwn9aD|O
Was du Liebe nennst|Bausa|171d|2hIY4sjfMeKwXXh2LvhrMo|H
Palmen aus Plastik|Bonez MC & RAF Camora|161d|6wHRm1KR8pzVDPdmR6Qovj|H
Ohne mein Team|Bonez MC & RAF Camora|161d||H
500 PS|Bonez MC & RAF Camora|181d|4UOXo3xWnxYdTf3sFyRaUG|H
Applaus, Applaus|Sportfreunde Stiller|131d|0qOZEyHXwMC5JqcUeTaPvi|RO
Halt dich an mir fest|Revolverheld|101d|4nAD2BvDZhbA9gdwde6qON|RO
Ich lass für dich das Licht an|Revolverheld|131d|55VQvOY6dT63vHmYlWJDpG|RO
Maschin|Bilderbuch|132d|2Lg1njXKvhgv72U9QkrwXi|RO
Bungalow|Bilderbuch|172d|0xCXcq4y44uHJtJ7zZDF3d|RO
Ich will nicht nach Berlin|Kraftklub|112d|0XcC71H8QAjrW0NUqXHX1A|R
Songs für Liam|Kraftklub|122d|2isyujVLDSr4lYhIo7qCRw|R
Schüsse in die Luft|Kraftklub|143d|0eLYvViVpIkau96EI76L6z|R
Komplett im Arsch|Feine Sahne Fischfilet|122d|0dhSlTqaH72QFBPaHwGf9y|R
So perfekt|Casper|112d||HR
Hinterland|Casper|132d|2uPDOny5jb6teyb9WEKFyc|HR
Deutschland|Rammstein|191d|2bPGTMB5sFfFYQ2YvSmup0|R
Johnny Däpp|Lorenz Büffel|161d|014Jl3WPQF9AT3kQRWVmku|P
Mama Laudaaa|Almklausi & Specktakel|181d|1RcWWgnw5fVm3wcNq11zBu|P
Ham kummst|Seiler und Speer|151d|30t2cItUPY7CvZOup7zptn|OP
I sing a Liad für di|Andreas Gabalier|101d|6o7ZNvDYk1Vtng2iVsm9nK|P
Hulapalu|Andreas Gabalier|151d|7M9Om994fy8bElE7COV9OG|P
Brenna tuat's guat|Hubert von Goisern|111d|3mFa1yhuPEwJFBCapnrjdo|OP
Vermissen|Juju & Henning May|191d|07f2b3CTdgKKlhv0mqUksz|H
Oft gefragt|AnnenMayKantereit|152d|05O75TNqW8S6sYYvoCDDIe|RO
Pocahontas|AnnenMayKantereit|161d|4poYvYKOKtpAOoXSIYeU0A|RO
Ausgehen|AnnenMayKantereit|191d|1uEQkaqiykbvR91UAHYGpk|RO
Cherry Lady|Capital Bra|191d|4j5WelE5mkf9A2jmts729h|H
Schatzi, schenk mir ein Foto|Mickie Krause|101d|09Uv0VMupu6Zcq1rcYJgnB|P
Nur noch Schuhe an|Mickie Krause|111d||P
Eine Woche wach|Mickie Krause|151d||P
Geh mal Bier hol'n|Mickie Krause|141d||P
Biste braun, kriegste Fraun|Mickie Krause|142d|5jgYvfbfT55Ie9oWIgcCV9|P
Scheiß drauf (Malle ist nur einmal im Jahr)|Peter Wackel|131d||P
Das Leben ist 'ne Party|Isi Glück|182d||P
Mallorca (Da bin ich daheim)|Mia Julia|152d||P
Oh Baby|Mia Julia|142d||P
Egal|Michael Wendler|172d|7rjW2CVIOmmQ7U5CGiZcnG|P
Traum von Amsterdam|Axel Fischer|101d||P
Polka, Polka, Polka|Brings|142d|6O0OwJjXAnmrevV7Sadhvx|P
Kölsche Jung|Brings|132d|6v3Rzc8reAqhJKURPWzpfR|P
Pirate|Kasalla|112d|5e5C8eGXasN7JZApzBfopQ|P
Stadt met K|Kasalla|133d||P
Alle Jläser huh|Kasalla|132d||P
Mer sin eins|Kasalla|163d|4mthl79G3w1tjmLJCYE9rn|P
Nie mehr Fastelovend|Querbeat|141d|7AAcQMV6Uw3YXt9TTx4b6r|P
Guten Morgen Barbarossaplatz|Querbeat|173d|7Ifj0WCBgX5uisabg3GkDm|P
Et jitt kei Wood|Cat Ballou|121d|6TmFBRcA3nbLgASXmMz7Ch|P
Dat es Heimat|De Räuber|142d||P
Für die Iwigkeit|De Räuber|163d||P
Leev Marie|Paveier|151d|6te4u5fA8mtW1DYoB9YV4t|P
Achterbahn|Helene Fischer|172d|3PeZRzO7dHCWFCOCv6HoGe|P
Herzbeben|Helene Fischer|171d|2eWIGR0SzhXXx3Mx6Lk1QZ|P
Phänomen|Helene Fischer|112d|5ibB8rMKDSh2NfrLCgZOkZ|P
Mit keinem andern|Helene Fischer|132d|34ZT7y6hyKlcSAjTKj7INN|P
Fehlerfrei|Helene Fischer|131d|6CypZbW3XWkgeW1kVPthQJ|P
Sieben Leben für dich|Maite Kelly|161d|3vMiVz4dMHyHVkWuduPTfj|P
Mein Herz|Beatrice Egli|131d|07ioqaz3qTnqEePaTHiNxE|P
Ich sterb für dich|Vanessa Mai|161d|4UXJPa2Bzja3kgEEfQXDHi|P
Na und?!|Ben Zucker|171d|2g8pMDC1lck27f85wSnO13|P
Was für eine geile Zeit|Ben Zucker|171d||P
Die immer lacht|Stereoact & Kerstin Ott|151d|6otnbBK8MrNOw3VtCCAmNN|P
Scheissmelodie|Kerstin Ott|162d|1jzZijGbHOBEFkFpbFERjC|P
Regenbogenfarben|Kerstin Ott|182d|5vTAA10kCHnz7utMO1jVvU|P
Warum hast du nicht nein gesagt|Roland Kaiser & Maite Kelly|141d|1Iy901cnZIdGzWE8xHdS6K|P
Sie sagte doch, sie liebt mich|Thomas Anders & Florian Silbereisen|181d|3hNXMA6rBQvKwQvaX7f481|P
Du schaffst das schon|KLUBBB3|152d||P
Das Leben tanzt Sirtaki|KLUBBB3|172d||P
Rock mi|voXXclub|131d|2ipwltYElIXuzmhAtxtv8N|P
Donnawedda|voXXclub|172d|7aWEMn9Ense7gyFfVT73av|P
Dorfkind|Dorfrocker|152d||P
Disco Pogo|Die Atzen|101d||P
Strobo Pop|Die Atzen & Nena|102d|0xTsllHxzqwYrsPUcruf72|P
Saufi Saufi|Tobee|182d||P
Helikopter 117|Tobee|152d||P
Ponte di Rialto|Roy Bianco & Die Abbrunzati Boys|192d||P
Olivia|Die Zipfelbuben|181d||P
Bierkapitän|Richard Bier|183d||P
1000 Träume weit|Anna-Maria Zimmermann|101d||P
Himmelblaue Augen|Anna-Maria Zimmermann|123d||P
Himmel auf Erden|Matthias Reim|152d||P
Verdammt, ich hab nichts, ich lieb dich|Matthias Reim|133d||P
Geboren, um dich zu lieben|Nik P.|123d||P
Ja ich will|Andrea Berg|132d||P
Lust auf pures Leben|Andrea Berg|102d||P
Nacht voll Schatten|Michelle|123d||P
Große Liebe|Michelle|103d||P
Paris|Michelle|113d|0rZtsXzD2byljMFshSStcM|P
Hey Mama|Beatrice Egli|183d||P
Ein Hoch auf die Liebe|Fantasy|123d||P
Ein weißes Boot|Fantasy|113d||P
Darling|Fantasy|143d||P
Blinder Passagier|Fantasy|153d||P
Senza te (Ohne dich)|Giovanni Zarrella & Pietro Lombardi|192d||P
Ein Prosit der Gemütlichkeit|Mickie Krause|113d||P
Lonely Boy|The Black Keys|111|5G1sTBGbZT5o4PNRc75RKI|R
Gold on the Ceiling|The Black Keys|112|5lN1EH25gdiqT1SFALMAq1|R
Figure It Out|Royal Blood|142|6V0A3jkb9ntudO0kmcJ1xd|R
Square Hammer|Ghost|162|4AbGkIVQC5wLDPOFjdEjDu|R
Mary on a Cross|Ghost|192|0ch6Jw2wxUnudfmxNMB12U|R
Out of the Black|Royal Blood|133|1INksmStBpxdNlBzwGUvsg|R
Can You Feel My Heart|Bring Me the Horizon|132|16pVm6CEelmu8uUlXEyq0s|R
Throne|Bring Me the Horizon|152|0TLM2RUQxaQpwdaRtl16i6|R
Radio|Rammstein|191d|5vZ4IeUenK2cHub2d7yfWk|R
Lass die Musik an|Madsen|122d|0K0tqzIIBefUPpV2ARxaaA|R
Love the Way You Lie|Eminem & Rihanna|101|4k5Rb51qsUSMFg6oFdVC48|H
Rap God|Eminem|131|6or1bKJiZ06IlK0vFvY75k|H
Super Bass|Nicki Minaj|101|5w2x4asD8tLayOKzzlbwPH|H
Swimming Pools (Drank)|Kendrick Lamar|121|0UubhGSWqaUfJY0UmYwD4Y|H
Money Trees|Kendrick Lamar|122|0UtnpKaReKUg2GquaSxCyD|H
Started from the Bottom|Drake|131|5DI9jxTHrEiFAhStG7VA8E|H
Black and Yellow|Wiz Khalifa|101|18QmsgC86DW2MSBV4zlucP|H
See You Again|Wiz Khalifa & Charlie Puth|151|4sOlfVwfBAJbCXvbYrgmpc|H
Bad and Boujee|Migos|161||H
XO TOUR Llif3|Lil Uzi Vert|171|4J7I1gbVKkCjKOsPq6iu2Q|H
Lucid Dreams|Juice WRLD|171|4WoPzWqUSRYhQbBZEfavjl|H
SAD!|XXXTENTACION|181|500rrRPwBWD2slEEljcha2|H
rockstar|Post Malone & 21 Savage|171|19bX4zmC2zDben2ldhoRB3|H
Sunflower|Post Malone & Swae Lee|181||H
The Box|Roddy Ricch|191|6CkWCVDNZg8w638zh6BDJY|H
Zusammen|Die Fantastischen Vier & Clueso|181d|35Ma4j9sPWhUAJ471naHV3|H
Ahnma|Beginner|161d||H
Endboss|Marteria|103d|02ywbmwM0tICk8EOhYIwpw|H
Verstrahlt|Marteria|102d|1wblDHAGAHk9v3prkgPZwI|H
Bengalische Tiger|Marteria|143d|3HwnKFdx5QwO4cpwuODMpS|H
Alles auf Rot|Casper|173d||HR
Du|Cro|122d|27iPwB996qUnv5oVq6QyjN|H
Whatever|Cro|131d|3jtWarFX9mNJpamfDTeP5J|H
Neben der Spur|Haftbefehl|123d||H
Chabos wissen wer der Babo ist|Haftbefehl|131d|55M8uEwBvW9VuPjPZJsGnA|H
069|Haftbefehl|143d||H
Kokaina|Miami Yacine|161d|0bAgUuRXs3q359aMIMrKdu|H
Melodien|Capital Bra & Juju|182d|5d35jcJj7WjDQBOHCHPY6t|H
One Night Stand|Capital Bra|181d|4i2DmyVwf29lEdmLGNTyGM|H
Neymar|Capital Bra & Ufo361|182d|50mQStZYV5QFgyGK9GOVZg|H
Prinzessa|Capital Bra|191d|0Tq0EhQpVeQJwV3E3P5Jti|H
Tilidin|Capital Bra & Samra|191d|0Dlcu2fgHklOnajVu2dUNU|H
Wieder Lila|Samra & Capital Bra|191d|2kkcJ8tSDV42LdWcPjy6We|H
110|Capital Bra, Samra & LEA|191d|67ojvEGRPAUCOohuMPqoRC|H
Magisch|Olexesh & Edin|181d|4gnuy9VBU2GGrN60UMB79t|H
Was hast du gedacht|Nimo|183d||H
Ya Hero Ya Merro|Mero|193d||H
Baller los|Mero|181d|3zx60vlUCgxx1MDNHuifUc|H
Risiko|Bonez MC & RAF Camora|182d|4HIv1dRF270YMyfvuxnF0d|H
Mörder|Bonez MC & RAF Camora|163d||H
Blockparty|RAF Camora|193d||H
Brot nach Hause|Apache 207|192d||H
Wieso tust du dir das an?|Apache 207|191d|6dNB3XdAzx7kTf5wa8Rg89|H
Gib ihm|Shirin David|191d|1C0mPNanER4fXkCnphKQlw|H
In My Mind|Dynoro & Gigi D'Agostino|181|3ZUALyBZfm4pRaMXMYRbbg|D
Opus|Eric Prydz|152|2CegzegOML05Zjll7MtSkr|D
Without You|David Guetta & Usher|111|1FTQxZlPGVQfUtWjPQfOsm|D
Play Hard|David Guetta, Ne-Yo & Akon|121|0BBZuOGGBj9u4X3rAfmae8|D
One|Swedish House Mafia|101|45v72KSt2Ay4xKIeJRBD5p|D
Save the World|Swedish House Mafia|111|1YgbVLqezpywSmjOxLrZN3|D
Don't You Worry Child|Swedish House Mafia|121||D
Hey Brother|Avicii|131|3RreQwfX4DKTrvKi1F2UIf|D
Waiting for Love|Avicii|151|2Zr5zgU9qEoOPvJbU0GScq|D
The Nights|Avicii|141|0QjpQP1w7apeMXzioL8sqN|D
Clarity|Zedd & Foxes|121|5JEyMbmqdPeD7FlyLv3fGp|D
The Middle|Zedd, Maren Morris & Grey|181|77H8prH1GjRJA2SC8odOPf|D
Feel So Close|Calvin Harris|111|7HN5gAm39wfAJI1k2Kd2Qo|D
Summer|Calvin Harris|141|6YUTL4dYpB9xZO5qExPf05|D
One Kiss|Calvin Harris & Dua Lipa|181|6Q3uDgXHhFFkbXuPPBjITF|D
This Is What You Came For|Calvin Harris & Rihanna|161|2vlDrKpOC0eSTqTDRcbYyw|D
Closer|The Chainsmokers & Halsey|161|7crMiinWx373rNBZBaVske|D
Don't Let Me Down|The Chainsmokers & Daya|161|1i1fxkWeaMmKEB4T7zqbzK|D
Where Are Ü Now|Jack Ü & Justin Bieber|151||D
Tremor|Dimitri Vegas, Martin Garrix & Like Mike|142|6AE0G24YXnDyEgE4L0efpB|D
Scared to Be Lonely|Martin Garrix & Dua Lipa|171|5FIgMDpiqbRA5GNr856M5i|D
Tsunami|DVBBS & Borgeous|131|0bxIveXLEDuH8W9fQL9xap|D
Epic|Sandro Silva & Quintino|112|5czjqNKeKd6OXtcAPbk0q3|D
Spaceman|Hardwell|122|0Rwz9n68bcfjIWOuQYFMPN|D
Firestone|Kygo & Conrad Sewell|141|1I8tHoNBFTuoJAlh4hfVVE|D
It Ain't Me|Kygo & Selena Gomez|171|6mDTcLsheIzu5tvaF25kl4|D
Stole the Show|Kygo & Parson James|151|5masKPHeAOVNgxdLebIcK7|D
Reality|Lost Frequencies & Janieck Devy|151||D
Prayer in C|Lilly Wood & The Prick & Robin Schulz|141||D
Sugar|Robin Schulz & Francesco Yates|151|3tnT9CZDukp6MF8UJuX04Z|D
Headlights|Robin Schulz & Ilsey|152|0tDC3KJPPu5eonGTtCURpq|D
Ain't Nobody (Loves Me Better)|Felix Jaehn & Jasmine Thompson|151|3vbqb78xzvD3CJl7ZeW83c|D
Book of Love|Felix Jaehn & Polina|152|6R6gyqf9jEyqnM3O0vkl2U|D
Alone|Alan Walker|161|0JiVRyTJcJnmlwCZ854K4p|D
Sonnentanz|Klangkarussell|121|4YRvb9B8cgvhst11qk8CKn|D
Roses|SAINt JHN|162|47MhyGA0XUtF9lZJtny3Pd|D
ily (i love you baby)|Surf Mesa & Emilee|191|3ZsfJjgenFXzqh1AIgsTJk|D
Losing It|FISHER|181|6ho0GyrWZN3mhi9zVRW7xi|D
Cola|CamelPhat & Elderbrook|172|1HrMWH5GUdK6Yi94rbANJA|D
Feed Your Head|Paul Kalkbrenner|153|7pgFHs8K5OgB9PGDY3sysE|D
Supersonic|Zedd|133||D
Herzalarm|Harris & Ford|193d||D
Dancing On My Own|Robyn|101|6aqNCrRA7vs7v6QvRpI50t|O
Just Give Me a Reason|P!nk & Nate Ruess|121|1mKXFLRA179hdOWQBwUk9e|O
Teenage Dream|Katy Perry|101|0ANT6UYhJaiRMMFcZ8nGv9|O
Set Fire to the Rain|Adele|111|73CMRj62VK8nUS4ezD2wvi|O
Price Tag|Jessie J|111|0AOp0osOgOfckGKGZVfCl2|O
What Makes You Beautiful|One Direction|111|4cluDES4hQEUhmXj6TXkSo|O
Story of My Life|One Direction|131|4nVBt6MZDDP6tRVdQTgxJg|O
Watermelon Sugar|Harry Styles|191|6UelLqGlWMcVH1E5c4H7lY|O
Bad Liar|Selena Gomez|173|4i0Jw1wdqzoRcQKJGdpgx5|O
Problem|Ariana Grande & Iggy Azalea|141|7E8edqa0m0ASLXkLfmWY03|O
thank u, next|Ariana Grande|181|4KBx9DSSbFaumwlEqjX4CP|O
7 rings|Ariana Grande|191|0nox76VxGYPIIIP7yr5I6o|O
Cruel Summer|Taylor Swift|191|1BxfuPKGuaTgP7aM0Bbdwr|O
We Are Never Ever Getting Back Together|Taylor Swift|121|7AEAGTc8cReDqcbPoY9gwo|O
Style|Taylor Swift|141|71PmZqBXH0RUETqxpwlV0w|O
Treasure|Bruno Mars|121|4G2Hbfwvn3oH7LxxPXjjGn|O
24K Magic|Bruno Mars|161|2gFvRmQiWg9fN9i74Q0aiw|O
That's What I Like|Bruno Mars|161|0KKkJNfGyhkQ5aFogxQAPU|O
Castle on the Hill|Ed Sheeran|171|6PCUP3dWmTjcTtXY02oFdT|O
The A Team|Ed Sheeran|111|1XpYodsD36XN7ygcdF7mJJ|O
Euphoria|Loreen|121|2knr7ikPt4l7bk92qS4ZXW|OD
Still|Jupiter Jones|111d|1fbZGGXWEVUM73NuSwqsbi|O
Nur in meinem Kopf|Andreas Bourani|112d|0WbJ62sNCPoDLpqIZmqwZP|O
Cello|Clueso|141d||O
194 Länder|Mark Forster|181d|64q4SWpo1RMTDMB1OTntDP|O
Sowieso|Mark Forster|162d|1CLljfgtXG6ODaJONSMkwQ|O
Flash mich|Mark Forster|142d|2aGDxHavIuRArjI3NwfaVY|O
Legenden|Max Giesinger|182d|51TqfZFJIyw3N8uaPFicMP|O
An guten Tagen|Johannes Oerding|191d|10N3Ya42oSzenewNOKAu71|O
Hundert Leben|Johannes Oerding|172d||O
Leiser|LEA|171d|1fTzkQQ4oH5TIN8HnSbjCa|O
Zu dir|LEA|171d|4ij2vmffYpMjCTDd38vvEV|O
Frische Luft|Wincent Weiss|172d|4o3psLfmwQ1z3GzU6LuScy|O
An Wunder|Wincent Weiss|181d||O
Leichtes Gepäck|Silbermond|151d|2kUUMGxMFcKItXfy36x7Th|OR
Elektrisches Gefühl|Juli|102d|3mtTc2I7SACbviaR8yvlvv|OR
Eiserner Steg|Philipp Poisel|102d|3iBMJMvcmCzerhF3QxMtfd|O
Barfuß am Klavier|AnnenMayKantereit|152d|4kr64ggr6ALZGxnkGdhK7b|OR
Endlich wieder Malle|Mia Julia|172d|0YVGoGkCRhiAyqksR2yN9H|P
Baci|Roy Bianco & Die Abbrunzati Boys|193d|0zNJNhdMow3NFfA04mSfBx|P
Tommi|AnnenMayKantereit|192d|4aFIMli7GhMfRXdR17UjlA|OR
Dicke Titten, Kartoffelsalat|Ikke Hüftgold|141d|5oeUxTRLAhdPvMMorIqBd2|P
Unser Zelt auf Westerland|Michael Wendler|142d|5JOWXl98NgTFL5OkB3Z6Mx|P
Amore Mio|Anna-Maria Zimmermann|133d|6k94KDuw5RCKB2kVK94MPM|P
Tanz|Anna-Maria Zimmermann|133d|52UCJkq6u54M8MENnOgzvd|P
Nicht verdient|Michelle & Matthias Reim|182d|3jUjZwov0BwoSIAiqTlBiT|P
Nur mit dir|Helene Fischer|173d|1t0hNpDu7FLFWi9Y4oru4W|P
Marathon|Helene Fischer|133d|5PQ5b7DrexSaLcevgNjpmr|P
Piraten wie wir|Andrea Berg|113d|5dpNmLirV05KGTOTtwZuPn|P
Seelenbeben|Andrea Berg|163d|5TR4SZn9AZq9fAi0bev0HU|P
Kick im Augenblick|Beatrice Egli|163d|3Ywtw0d6wryXNYYCARNd2t|P
Wegen dir (Nachts wenn alles schläft)|Kerstin Ott & Howard Carpendale|193d|1Ez4hjSUDUmD1qj3Vs1uIq|P
Die Liebe siegt sowieso|Maite Kelly|183d|4fThp8A6ywfET7m26KnNYa|P
Egal was andere sagen|Eloy de Jong|183d|7MNyM2DCnKx3KdXYldisdo|P
Schritt für Schritt|Eloy de Jong|183d|3zvdi4BhAxOecxL2oHvFp5|P
Tu nicht so|Sonia Liebing|183d|0wmFsuw9mboC8hzk4vrcyB|P
Zuckerpuppen|Andreas Gabalier|133d|25lmF20RRh7LGDMf6tcKKp|P
A Meinung haben|Andreas Gabalier|153d|43BmRSHubxlyblK5FMvodz|P
Ziwui Ziwui|voXXclub|143d|0QUXAcTdhrT27DbfuuphyW|P
Jeck Yeah!|Brings|153d|37aspHNRFXM4aZlbjJEHLp|P
Liebe gewinnt|Brings|173d|14F7mNIqR3ixIswXIWZs73|P
Hück steiht de Welt still|Cat Ballou|133d|695tQjIFDbKPRwpDs38JNt|P
Liebe deine Stadt|Cat Ballou, Mo-Torres & Lukas Podolski|162d|2BreDMOPIaDONlcmzrH1GG|P
Immer noch do|Kasalla|123d|0RoscL4ut9vH1CU49dUpy1|P
Fleisch un Bloot|Kasalla|123d|7etjP3l6HNBlLXb9MSFsPH|P
Dä Plan|Querbeat|163d|3Wj44AtK8gStaPWY1qJb0A|P
Jedäuf met 4711|Klüngelköpp|133d|73h4ZP9bUv18ZVG9TZodT7|P
Ohne Dom, ohne Rhing, ohne Sunnesching|Domstürmer|153d|6OS8Pbp8BKYGUEsMM4Xg7q|P
everything i wanted|Billie Eilish|191|3ZCTVFBt2Brf31RLEnCkWJ|O
Another Love|Tom Odell|121|3JvKfv6T31zO0ini8iNItO|O
Snowman|Sia|171|7uoFMmxln0GPXQ0AcCBXRq|O
Unstoppable|Sia|161|0rIQnAMAUvJo3yLT2FBwTb|O
Whatever It Takes|Imagine Dragons|172|6Qn5zhYkTa37e91HC1D7lb|RO
Astronaut in the Ocean|Masked Wolf|191|3PRFQQJfMc7xd5tnXhp336|O
Bloody Mary|Lady Gaga|111|3qk4i6DRjtagkjF3hZnXp2|O
Arcade|Duncan Laurence|191|3Yyj76BeYt3QIffwKpRuKL|O
Nonstop|Drake|182|0TlLq3lA83rQOYtrqBqSct|H
Hardcore High|Juju|193d|4qX18Am6dJZg0ovgddL7w6|H`,
120:`Physical|Dua Lipa|201|7toYVidBIpAmM8Ife3LGrP|OD
Levitating|Dua Lipa|201|1dI77VhaLcQSgQLSnIs03D|OD
Houdini|Dua Lipa|231|6D8y7Bck8h11byRY88Pt2z|OD
Heat Waves|Glass Animals|201|02MWAaffLxlfxAUY7c5dvx|RO
As It Was|Harry Styles|221|4Dvkj6JhhA12EX05fT7y2e|O
Late Night Talking|Harry Styles|222|1qEmFfgcLObUfQm0j1W2CK|O
Midnight Sky|Miley Cyrus|202|46wp222sXoQgjYF9D9gPgk|O
Flowers|Miley Cyrus|231|7DSAEUvxU8FajXtRloy8M0|O
Espresso|Sabrina Carpenter|241|2HRqTpkrJO5ggZyyK6NPWz|O
Please Please Please|Sabrina Carpenter|241|2tHwzyyOLoWSFqYNjeVMzj|O
Manchild|Sabrina Carpenter|251|2BwO5K8Q7EPAJSGze3AAh9|O
Therefore I Am|Billie Eilish|201|20R4HfKloPKgXDqU7UKk3x|O
What Was I Made For?|Billie Eilish|231|7wZa0JXBfFS8W5abYnHWKC|O
Birds of a Feather|Billie Eilish|241|6dOtVTDdiauQNBQEDOtlAB|O
APT.|ROSÉ & Bruno Mars|241|4wJ5Qq0jBN4ajy7ouZIV1c|O
Die with a Smile|Lady Gaga & Bruno Mars|241|7so0lgd0zP2Sbgs2d7a1SZ|O
Abracadabra|Lady Gaga|251|2LHNTC9QZxsL3nWpt8iaSR|O
Save Your Tears|The Weeknd|201|5AG3LHmg3FyVbRESspoPAD|OH
drivers license|Olivia Rodrigo|211|4ml4WlnHDEpOK8HRVYTCWf|O
good 4 u|Olivia Rodrigo|211|4ZtFanR9U6ndgddUvNcjcG|O
vampire|Olivia Rodrigo|231|5VJETUjJ7y46bAz4min5IB|O
Easy on Me|Adele|211|46IZ0fSY2mpAiktS3KOqds|O
Bad Habits|Ed Sheeran|211|6ex1Pz3pntgy4NPtxHXN2V|O
Shivers|Ed Sheeran|211|3xWGA8pa0IKFI7IMPri4P0|O
Azizam|Ed Sheeran|251|0sCvjs8IVBhxXVhg7jQemt|O
Montero (Call Me by Your Name)|Lil Nas X|211|1SC5rEoYDGUK4NfG82494W|H
Industry Baby|Lil Nas X & Jack Harlow|211|2Pner0zYKaSPQ3YeYYXdup|H
Stay|The Kid LAROI & Justin Bieber|211|5Q3bOD4UmUtMmFD1u1pEXF|H
Zitti e buoni|Måneskin|211|776AftMmFFAWUIEAb3lHhw|R
I Wanna Be Your Slave|Måneskin|211|4pt5fDVTg5GhEvEtlz9dKk|R
Cold Heart|Elton John & Dua Lipa|211||OD
WAP|Cardi B & Megan Thee Stallion|201|6j23yxl5Sktj2uvf9Yb3gK|H
Woman|Doja Cat|212|2ds0pWAKDaq9yz3o6rexbk|OH
Paint the Town Red|Doja Cat|231|56y1jOTK0XSvJzVv9vHQBK|OH
Break My Soul|Beyoncé|221|5pyoxDZ1PX0KxBxiRVxA4U|OH
Texas Hold 'Em|Beyoncé|241|7wLShogStyDeZvL0a6daN5|OH
About Damn Time|Lizzo|221|1PckUlxKqWQs3RlWXVBLw3|H
cardigan|Taylor Swift|201|4LEK9rD7TWIG4FCL1s27XC|O
Anti-Hero|Taylor Swift|221|0V3wPSX9ygBnCm8psDIegu|O
The Fate of Ophelia|Taylor Swift|251|31TXxq8gfgYyrYClnYY48m|O
Unholy|Sam Smith & Kim Petras|221|0zZKjFYi28xVcZoMbc50Nt|O
I'm Good (Blue)|David Guetta & Bebe Rexha|221|6cowODgsCvPJgBkRItyOAj|D
Miss You|Oliver Tree & Robin Schulz|221|4bgC9zzsEIxJkWt3NpsQiv|D
Calm Down|Rema|221|3BnDvpeuGOj21Ir2aVEtQo|O
Kill Bill|SZA|221|1Qrg8KqiBpW07V7PNxwwwL|H
Padam Padam|Kylie Minogue|231|3ugl9pyUYsDw7zfTcJjpsJ|OD
Rush|Troye Sivan|232|1DiNejIYFe9I5n0itU9avi|OD
Beautiful Things|Benson Boone|241|3OD3UsYexvqEH6UHEFHrZu|O
Too Sweet|Hozier|241|0AjmK0Eai4zGrLaJwPvrDp|RO
A Bar Song (Tipsy)|Shaboozey|241|5fZJQrFKWQLb7FpJXZ1g7K|X
Lose Control|Teddy Swims|231|4SwwlSlURm7oEHfZYt5oQv|O
Stick Season|Noah Kahan|221|5MZd8yF3u7MqABzQbuhpDv|O
I Had Some Help|Post Malone & Morgan Wallen|241|5IZXB5IKAD2qlvTPJYDCFB|O
Not Like Us|Kendrick Lamar|241|6AI3ezQ4o3HUoP6Dhudph3|H
luther|Kendrick Lamar & SZA|241|2CGNAOSuO1MEFCbBRgUzjd|H
360|Charli xcx|241|5wmv111MUsMc9yLb4gKwa6|OD
Apple|Charli xcx|242|1juBRo49adrKPIJDdOf6zt|OD
Pink Pony Club|Chappell Roan|201|6393yGahSJ9slVdOwSxOVR|O
Good Luck, Babe!|Chappell Roan|241|0WbMK4wrZ1wFSty9F7FCgu|O
Ordinary|Alex Warren|251|2RkZ5LkEzeHGRsmDqKwmaJ|O
Golden|HUNTR/X|251|1CPZ5BxNNd0n0nF4Orb9JS|O
Messy|Lola Young|241|35ISBknsCeZQtq66xABI9g|O
Dynamite|BTS|201|5QDLhrAOJJdNAmCTJ8xMyW|O
Butter|BTS|211|1mWdTewIgB3gtBM3TOSFhB|O
Wellerman|Nathan Evans|211|0WoQSoNO40qdY3j6PxMy4b|OP
Chaise Longue|Wet Leg|212|0nys6GusuHnjSYLW0PYYb7|R
Starburster|Fontaines D.C.|243|09ttHg3ZNVgDlYBZa1ZBw0|R
Escapism.|RAYE & 070 Shake|222|5mHdCZtVyb4DcJw8799hZp|OH
Prada|cassö, RAYE & D-Block Europe|231|59NraMJsLaMCVtwXTSia8i|D
(It Goes Like) Nanana|Peggy Gou|231|5Hijdt7rmbj9fUJdXEs6Nz|D
Tattoo|Loreen|231|1DmW5Ep6ywYwxc2HMT5BG6|OD
Belong Together|Mark Ambor|242|0rtDE9zfXbamTlRUSwY7zy|O
Wildberry Lillet|Nina Chuba|221d|6LBmaJYwbLHfQwIreMCLlw|OH
Mangos mit Chili|Nina Chuba|232d|7AyE8MRf4dIK75mqqpks9S|OH
Komet|Udo Lindenberg & Apache 207|231d|7oQepKHmXDaPC3rgeLRvQu|OH
Fame|Apache 207|201d|0QjjaCaXE45mvhCnV3C0TA|H
Bläulich|Apache 207|201d|2WRTnY0slmFgWcrmEr8dPj|H
Layla|DJ Robin & Schürze|221d|5ucyKDPjLpYLGadsRO1wSB|P
Zeit|Rammstein|221d|2KsHzM4L7ThhNJB6MHXkPx|R
Zick Zack|Rammstein|222d|2w7Ca8DNYXBCgA6Bht7o0N|R
Angst|Rammstein|222d|0UuNO0yYvsMPlyLF7RfQlg|R
Airwaves|Pashanim|202d|5CqkgDH8QZjSqqI3HmYxDD|H
Übermorgen|Mark Forster|201d|1Z3244VwvAV0TymMYYoHXt|O
Ich darf das|Shirin David|211d|0i239e7IfbcMy4xx3FGMNz|H
Lächel doch mal|Shirin David|231d|1cU1DGf7AD7lrEDw7GALTQ|H
Bauch Beine Po|Shirin David|241d|64f3yNXsi2Vk76odcHCOnw|H
Sie weiß|Ayliva & Mero|221d|6JUeZ04YG6WIy937AgIPsR|OH
Hässlich|Ayliva|231d|3an1JVi8OsE0aG6dMS4Pes|OH
Wunder|Ayliva & Apache 207|241d|4b3W0IbHDwHCvjSs708Tr4|OH
Ohne Benzin|Domiziana|221d|3a0F2N6rXJSibQTp77xH4f|H
Friesenjung|Ski Aggu, Joost & Otto Waalkes|231d|7b8Z1GU2plJy3aASZTiolF|HD
Nachts wach|Miksu/Macloud & makko|222d|5LJfojuv2rI4pEjjBmBiMq|H
Das ist alles von der Kunstfreiheit gedeckt|Danger Dan|211d|5axr5HmbZwBFHkc9mlU5aC|RO
Wackelkontakt|Oimara|241d|4x7j9ed3FRH6CHj27kiTQ3|OP
Tau mich auf|Zartmann|251d|48m01nmIsPFRKgGjHRM9VX|OH
Baller|Abor & Tynna|251d|4kbkYbhWNiSJraySknB4hD|OD
Auf & ab|Montez|211d|2sFsvaMRe8PKo5AFdBE9qC|OH
Oberteil|Isi Glück|222d||P
Delfin|Isi Glück|232d||P
Dicht im Flieger|Julian Sommer|221d|6sS77FZh2eJfYBsFUW6hjI|P
Der Zug hat keine Bremse|Mia Julia, Malle Anja & Lorenz Büffel|221d||P
Null auf 100|Helene Fischer|212d|7EaOTvjHmKIggCd0FFTus3|P
Bella Napoli|Roy Bianco & Die Abbrunzati Boys|221d|1W14FFFgsM0m6DUt3Tf6NP|P
Mountain Man|Kreisligalegende|203d||P
Komet der Nacht|Giovanni Zarrella|213d||P
CIAO!|Giovanni Zarrella|213d|52vLEpGb1H5tCEcYqR6qS3|P
The Emptiness Machine|Linkin Park|241|1EDPVGbyPKJPeGqATwXZvN|R
Rapstar|Polo G|212|3YZ5gPYspB2jNZ0KvUvv0m|H
FE!N|Travis Scott & Playboi Carti|231|3KEMjT3QVfKIl4E9DIcrmF|H
2002|Bausa & Apache 207|202d||H
Boot|Apache 207|201d|12KENAKQY5JvAsRURN7TzB|H
Thunfisch & Weed|Apache 207|212d||H
Hoes Up G's Down|Shirin David|201d|2JyqqqqiwX0nT4iAKyJ9Va|H
Babsi Bars|Shirin David|213d|6JOAAQNp721ZTe48yoX42A|H
Ich hasse dich|Nina Chuba|222d||HO
Glatteis|Nina Chuba|223d||HO
Nachtschicht|Luciano|223d||H
Beautiful Girl|Luciano|221|5xX2LYdXyx0Boa61rZOjq5|H
Sommergewitter|Pashanim|202d|2H7jZg2HliuQhZjfBblLrZ|H
Paris Freestyle|Pashanim|223d||H
Zukunft Pink|Peter Fox & Inéz|221d|1uUgy87UHT9rlbxHirty3g|H
Where Are You Now|Lost Frequencies & Calum Scott|211|1JzH2IS7bVWpMkNIJqywaB|D
In Your Eyes|Robin Schulz & Alida|202|1ME3PNQYZbMGN73NN2Vhlh|D
Stumblin' In|CYRIL|231|0h3Xy4V4apMraB5NuM8U7Z|D
Ferrari|James Hype & Miggy Dela Rosa|221|5YlN4AKmuR7eKxSrk3cMJo|D
Head & Heart|Joel Corry & MNEK|201|0eShsrpPTBZWLyB9Um3oY0|D
My Head & My Heart|Ava Max|201|5hIVN3hLrQKNgLAi27mPMY|D
Rumble|Skrillex, Fred again.. & Flowdan|232|74fmYjFwt9CqEFAh8ybeBD|D
Miracle|Calvin Harris & Ellie Goulding|231|2qwRUeQhsZwZaLKceoflwh|D
Move|Adam Port & Stryv|241||D
Liebe auf der Rückbank|FiNCH & Tream|232d|2FiJGvN3fiXMwms9IftNV0|D
Abfahrt|FiNCH|203d||D
we can't be friends|Ariana Grande|241||O
Vamos a Marte|Helene Fischer & Luis Fonsi|211d|3ATomrdxDxEsAZ2h72MwJ3|P
Volle Kraft voraus|Helene Fischer|213d|3NXfBWNIg7uMKPW76MhyMn|P
Einfach Hello|Maite Kelly|213d|4TOyanblvJRamQ2qSb3kyI|P
Eine Nacht|Ramon Roselly|202d|7AgLXVsuToMUB8BlPdiWxr|P
Unendlich|Ramon Roselly|203d|4j1I7J0STUOFSAkxpvTmNa|P
Bügel dein Dirndl gscheit auf|Andreas Gabalier|223d|3f6WIDBSb4RVYRQkOCQEYG|P
Oben unten|Räuber|233d|5xxbVTbbFGomX8LL3izvpA|P
Dance the Night|Dua Lipa|231|11C4y2Yz1XbHmaQwO06s9f|OD
Training Season|Dua Lipa|241|5b5cPscqVEMChvDqscVw26|OD
Illusion|Dua Lipa|242|5q0EXnBYyeCdXD72FzJxH0|OD
Lunch|Billie Eilish|242|629DixmZGHc7ILtEntuiWE|O
Happier Than Ever|Billie Eilish|211|4RVwu0g32PAqgUiJoXsdF8|O
No Time to Die|Billie Eilish|201|527BVezmvYjbc4JlVJW4Xj|O
Take My Breath|The Weeknd|212|2vgUijXOTRMnWXDtvgMp2b|OH
deja vu|Olivia Rodrigo|212|4GdkGy8VmMx0E28G4guvcW|O
bad idea right?|Olivia Rodrigo|232|3IX0yuEVvDbnqUwMBB3ouC|O
Karma|Taylor Swift|222|7KokYm8cMIXCsGVmUvKtqf|O
Fortnight|Taylor Swift & Post Malone|241|2OzhQlSqBEmt7hmkYxfT6m|O
willow|Taylor Swift|201|3Uo7WG0vmLQ07WB4BDwy7D|O
Used to Be Young|Miley Cyrus|232|41WQUSINanQHfhfKpFDsms|O
Eyes Closed|Ed Sheeran|232|1fIpU5aM3ehoAx27TSwXrs|O
Sapphire|Ed Sheeran|251|7HXUFIILHAhS6esiRy5Ibz|O
Oh My God|Adele|211|3Kkjo3cT83cw09VJyrLNwX|O
I Drink Wine|Adele|212|6v0UJD4a2FtleHeSYVX02A|O
Feather|Sabrina Carpenter|232|2Zo1PcszsT9WQ0ANntJbID|O
Nonsense|Sabrina Carpenter|222|3MVIHbuVWx7MLRRdHWnd8j|O
Taste|Sabrina Carpenter|241|5G2f63n7IPVPPjfNIGih7Q|O
Guess|Charli xcx & Billie Eilish|242|0xzBmAsCfu3AzX1W0GYtMJ|O
Speed Drive|Charli xcx|232|7GRv55NwkjxU2ysJLwzC9c|OD
Red Wine Supernova|Chappell Roan|232|1PwsO9T862TqEyq4ZiuTME|O
HOT TO GO!|Chappell Roan|231|3j6CeoBBlm40Msn1JE1SPD|O
The Giver|Chappell Roan|252|5xHgo5JN0wfsV41HnRaos5|O
Austin|Dasha|231|6b81dy3WjbozXK6b7C1gu5|O
Scared to Start|Michael Marcagi|242|5tPS0TACDWeW2bEHbznmBO|O
Stargazing|Myles Smith|241|3Vr3zh0r7ALn8VLqCiRR10|O
Nice to Meet You|Myles Smith|241|726SEjbF3ToEbYbn43gnxl|O
Northern Attitude|Noah Kahan|222|0C8icBil8DQLs2u35eKIa5|O
greedy|Tate McRae|231|6wCv0m87EJ6kYGUi5c0kbG|O
exes|Tate McRae|232|6RGVgepzeIBgl4iFQyTayh|O
Water|Tyla|231|0wYwXrgGrrU1idueX5A1wJ|O
People|Libianca|222|26b3oVLrRUaaybJulow9kz|O
Cupid|FIFTY FIFTY|231|4VyCrRtc9UbYF6SGDuLFwg|O
Super Shy|NewJeans|232|5sdQOyqq2IDhvmx2lHOpwd|O
Pink Venom|BLACKPINK|221|5P3o95Jf0YBQRQ4j2XPpfC|O
How You Like That|BLACKPINK|201|6bvZRLLkBKkmgpBJTTj3QK|O
Bones|Imagine Dragons|221|0HqZX76SFLDz2aW8aiqi7G|RO
abcdefu|GAYLE|211|4fouWK6XVHhzl78KzQ1UjL|O
Snap|Rosa Linn|221|5hx7w26Zi3zafMgvMTUqF6|O
SloMo|Chanel|212|53eytpxhPGfA5gNbYPzPdz|O
Think About Things|Daði Freyr|202|77yGu0p7APK39lotu7CLk5|O
Je me casse|Destiny|213|559RWsQqSe4fNUffI9P7mW|O
Shum|Go_A|212|29bhnde7Gvnp7rvY9zsq5S|O
Cha Cha Cha|Käärijä|231|2Nq2IkUtXoO1DJ0A4bNBcj|O
Rim Tim Tagi Dim|Baby Lasagna|241|4NZSSRVfXhwNTr8T00H2So|O
The Code|Nemo|241|2eKkLkQcKRINUndAxUdGkH|O
Wasted Love|JJ|251|0iLuhLSwgaGI6Q1kmVMVu7|O
Always on the Run|Isaak|242|3BJ0uXKEz9fUxCbZle1rCE|O
Blood & Glitter|Lord of the Lost|222|4ZAqNhkOEi32zzrY5ybilV|O
First Class|Jack Harlow|221|3os9JEuXCDI2u8uoKi0xPY|H
Lovin on Me|Jack Harlow|231|3fpM9FZbtQkoCSATHmGpgJ|H
Super Freaky Girl|Nicki Minaj|221|2yjlYDiNiQkdxVqTlaSrlX|H
Just Wanna Rock|Lil Uzi Vert|222|6rY6SxTtJC2dockVV136q7|H
squabble up|Kendrick Lamar|241|4kGlAkGC58crFvxfegBhNs|H
tv off|Kendrick Lamar & Lefty Gunplay|242|75bsrBtmM57lhi55yOfzBL|H
Like That|Future, Metro Boomin & Kendrick Lamar|241|5M2KX4eOJLWlPdjV1UPwzS|H
Creepin'|Metro Boomin, The Weeknd & 21 Savage|221|1Tr5FhvxC4IlRXYJHCXJdZ|H
Rich Flex|Drake & 21 Savage|221|7uWIJXsugQIMaxcYXMxeZV|H
Snooze|SZA|221|7aQi48ImHQsfni7tDlFQvL|H
Good Days|SZA|202|10sFUdHmJAChUw36XaEOGV|H
Houdini|Eminem|241|1CDQzbCz4KSQxHe7LMEgRM|H
Godzilla|Eminem & Juice WRLD|201|7kP9UmZiA6YN2S3w5XObGN|H
Savage|Megan Thee Stallion|201|1zp1bDulaeBV2Jr4JCKUIU|H
ROCKSTAR|DaBaby & Roddy Ricch|201|2nM1RCHSv4M7L4aIw6N0se|H
Whats Poppin|Jack Harlow|201|0jhHGr5lc6mZGgWXwwdkmd|H
Be a Hoe/Break a Hoe|Shirin David & Kitty Kat|212d|0AbWRjGhzZDlWEoUs4VOUQ|H
Emotions|Ufo361|203d|1DT8DekueUSz9vVYpBbwsX|H`
};
const SONGS=Object.entries(SONGS_RAW).flatMap(([b,r])=>r.split('\n').map(l=>{const [t,a,c,i,g]=l.split('|');const y=+c.slice(0,2);return{t,a,y:(+b>=100?2000:1900)+y,b:+b,n:+c[2],d:c[3]==='d',l:i?'https://open.spotify.com/track/'+i:'',g:g.replace('k',''),x:/^[SP]/.test(g)&&!g.includes('k')}}));

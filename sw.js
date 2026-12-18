// Keeps the game on the device, so it opens without a connection.
// tools/build-web.mjs fills in the list: every file with its SHA-256.
// A version is stored complete or not at all, so old and new files never mix.
const FILES = {
 "version": "c0aa4afdf2ff",
 "list": {
  "index.html": "sha256-XNEJKo8K5jV8rwe45CCPnJp9x+TQxCMW3FuBn6gn2nU=",
  "privacy.html": "sha256-nprrCm1BSS7hM9zTNYoW55UmFxNVi2jkYKcNhIjYeNc=",
  "reading.css": "sha256-67Jz3rk8eHK3jCe970QnxDvrXsIKej709ypT0Jvo8L8=",
  "site.webmanifest": "sha256-BoGIp0/m5HuVDTuQuOTom26+BdzlycvAIgiDKXwZEzY=",
  "icon.svg": "sha256-SfTGuIhrVP2jO+0Sgluwyg2i8dGz8oibFG+sCp1ljCU=",
  "icon-192.png": "sha256-fU8ruAxC97RRimNBlQK5nLmVAEVbaAsBYQ110szP00I=",
  "icon-512.png": "sha256-/5b8ZWnM57AIlVi16eS+Fg6kRLRUuXK4K8w14jU/q8U=",
  "icon-maskable.png": "sha256-hHDCP8Qb1YDman+7ziPXvNJJ32TSQHdCT2XCfwBrAxE=",
  "apple-touch-icon.png": "sha256-2EYtFeVTFHY78FbEKEiqKcERYf7jM6RYxpEUuQ6P6Ro=",
  "v-b7771c977d/styles.css": "sha256-axScbmZnb4bMAasRrsV9iQgT9+Y5vBrQNN3EFqbJuAo=",
  "v-b7771c977d/src/config.js": "sha256-dVzj8T8KZB1Da8qymeJ/Qp6S4weO9N+AcRAxVOZ1JPM=",
  "v-b7771c977d/src/install.js": "sha256-ZYnmxJovyZ8eboCzLB4JqW1PqOcexYajz9J2h45zR1o=",
  "v-b7771c977d/src/lines.js": "sha256-8M4KwZFxzfRyg4XPL/FAudmvVI0chY6VBKUrjwAWC7A=",
  "v-b7771c977d/src/main.js": "sha256-NEnN8lHyyOI9o4PhHWfzVwQxlNma9atRGu8F+9Bc2Q4=",
  "v-b7771c977d/src/narration.js": "sha256-vp1s1QrhREtMWNyA+PDYv2VIfsVMyGeQRXlc4Nc/9NM=",
  "v-b7771c977d/src/pictures.js": "sha256-qDOEXcxqKT8vuhcGgyZGPGIkUx57rlF+nkRvNhB81E4=",
  "v-b7771c977d/src/progress.js": "sha256-1vhIoPtsGQP1SxdziNoUDn5aEFp9cnixT1wM1LF2dFw=",
  "v-b7771c977d/src/questions.js": "sha256-jlmzNi0+OhTJdv6dJb4eFOgB0kVSjFLSrusz8nm8SIs=",
  "v-b7771c977d/src/sound.js": "sha256-Bv0Mi7G03N2+Jsy8LmLP3oxpJScKFfiuIzQNMxFl/v8=",
  "v-b7771c977d/audio/welcome.aac": "sha256-ROCr0XeCY0pSOasV/H4k4ssYYrm7qV2zt1+DqN8MDsc=",
  "v-b7771c977d/audio/choose.aac": "sha256-ZMDZSfGTh80sgRwWNj/XXHvVodv5ztU78sXGw/OVVBw=",
  "v-b7771c977d/audio/math.aac": "sha256-iQkcXKFPLKBiCPIqrVFsn+Q15+v4uf1HwYR4bPJ+/yU=",
  "v-b7771c977d/audio/letters.aac": "sha256-yypMhZkNfXJrANO/7SNaF/CfBwubtrzwVSv4ZMymHvg=",
  "v-b7771c977d/audio/book.aac": "sha256-Ga7jhZ5/dMv5ehE4hyGs/vqF3VCKNSOhoVwz+vyG7Ds=",
  "v-b7771c977d/audio/n1.aac": "sha256-N1XdL6u7PStgM1ZPRlM5hXQSJBMDuw6LYsq51I1bEkA=",
  "v-b7771c977d/audio/n2.aac": "sha256-Wy6FkPhxg3VFBHQe+oPGnyjsvXwnGkB/GJFLyJSCpCY=",
  "v-b7771c977d/audio/n3.aac": "sha256-R8ycA/D6k1JpeFTAB/zAWK+HI2FDANiLruzbpN+5HVY=",
  "v-b7771c977d/audio/n4.aac": "sha256-oyo1d8VaG2TIvlCQ3O7yC2l7BTJiwDn4SzktjqR4RWA=",
  "v-b7771c977d/audio/n5.aac": "sha256-jRdqZG88Y4awlcyxy+LJ9yoJnOD+LoaXNpGxH282ZlY=",
  "v-b7771c977d/audio/n6.aac": "sha256-wSCGQBl/t2Zby58u0k3vU1rI/2SQz4C0tqNUqv7H2pw=",
  "v-b7771c977d/audio/n7.aac": "sha256-2IWu/8fCNipybuex0MKytQZGrglAie+SlfzmcvbUyJo=",
  "v-b7771c977d/audio/n8.aac": "sha256-RlitEdv+je/jTNo6RYwtc4JJ4PjM3YHX0Qlbs/XXz1s=",
  "v-b7771c977d/audio/n9.aac": "sha256-IbxfJEVzo96XT3a4XyxXaxIRh3mw9Su7jK3iIkaj3dc=",
  "v-b7771c977d/audio/n10.aac": "sha256-ejEfCjU0mLwksHcnD+eM82dyTwvdQvOuaDX+55IOhkk=",
  "v-b7771c977d/audio/count.aac": "sha256-N+BI0efTzSpNaPiWhldskiXy+Rbeb0s1cm0dQjhB1qQ=",
  "v-b7771c977d/audio/matchNumber.aac": "sha256-OtKP8oXNPtUXlOP/29QV1DsTASxEnRLI2VJRw7VUQ9M=",
  "v-b7771c977d/audio/more.aac": "sha256-pqNrhLG7RnGWW8010qSa1ZFxJMkOQ8XvIMV2TjxMQFA=",
  "v-b7771c977d/audio/sum.aac": "sha256-4/ZHemFrGanIGlUEBM07VBwIWecsX0JhaOWlsll6a4U=",
  "v-b7771c977d/audio/matchLetter.aac": "sha256-GTuYtoEeD8BX228HujvvlXZTAZi/FLqQ+jVBWYUtd/g=",
  "v-b7771c977d/audio/matchPicture.aac": "sha256-Wwg7gjjuqDHSnUSo22Ti1gUn6QOYrb2zFeiAQ4v6cyY=",
  "v-b7771c977d/audio/find01.aac": "sha256-QlI+55NyargSxJXjSX9tvwKjoKkEd/7wEVnTMma9J+w=",
  "v-b7771c977d/audio/letter01.aac": "sha256-71GOebOJ0InczD+7KMse6+a7gxeMxPF5egIh9JfxNjo=",
  "v-b7771c977d/audio/word01.aac": "sha256-9BcaHEQXtSVTZgIm3jL614PjZark+4fHYpwKNjguERI=",
  "v-b7771c977d/audio/first01.aac": "sha256-l/Y1CaMDpNB0VDtGqIdsJWdSaqMOeZk6jEZBlPg8UNc=",
  "v-b7771c977d/audio/find02.aac": "sha256-pM65DKswtOtIPxOYKB/sf01hMXMTRpfANy1qc6uzPjA=",
  "v-b7771c977d/audio/letter02.aac": "sha256-cMGCK5FHOhLwI8GiFTW0pBT5+ahaFTfoNNZxDcGKCHQ=",
  "v-b7771c977d/audio/word02.aac": "sha256-HcQADnZOmoTQ3wfBydyhHr0HFGyXDyangnGINVW9wnA=",
  "v-b7771c977d/audio/first02.aac": "sha256-vJwEHlr3RLaL0weqAr4UsKqnzy3MtZbmfey7Hs4LcCc=",
  "v-b7771c977d/audio/find03.aac": "sha256-yDIgIZnvXJN2AA6ilF08toVvjOIxgXHtJ3zShuBjlB0=",
  "v-b7771c977d/audio/letter03.aac": "sha256-H99TOJEN3tf6NYVjdBfzfE6WQAgVtbsdWgnmXA7St2k=",
  "v-b7771c977d/audio/word03.aac": "sha256-m02aosJfvlvPyIn4Y2mXFTEYTP8X3SgMFRB4hBw9D2g=",
  "v-b7771c977d/audio/first03.aac": "sha256-B5FlKRyI8MlLId/hg1XRByYpSC/foyJfNj2LE9Zjr/0=",
  "v-b7771c977d/audio/find04.aac": "sha256-rd47cSw+RAWMgSW6Re1HIVIAXfaS2I2ahnOz5Fn3qyE=",
  "v-b7771c977d/audio/letter04.aac": "sha256-KJODO2ukrO/kpTV2OGTjdfVHb5Pm/oc+NjkxAo56phc=",
  "v-b7771c977d/audio/word04.aac": "sha256-dJ1HNbFWlY+W8h7hYfd0yqjlEVyr1BGe7xxZgiRXcnQ=",
  "v-b7771c977d/audio/first04.aac": "sha256-4rNQ5uzy0FptDkb7gBQd/TAVXl/Z03xXKersHLG1QNE=",
  "v-b7771c977d/audio/find05.aac": "sha256-5nnX4etbDHJF2cgfSt+6OZGkj7t+4AZWVBTNl7RhKQ0=",
  "v-b7771c977d/audio/letter05.aac": "sha256-TedUfPFhFRmvCg4l9Mg9Dt2C2J7nbeib8Tl4csfYyWo=",
  "v-b7771c977d/audio/word05.aac": "sha256-HyTRWRw+f+TANnKFzycCSqgW8ixk673HN1v/BBjb2Nc=",
  "v-b7771c977d/audio/first05.aac": "sha256-BhXmBej32KkuJqlGESLlazT1A4zaubsGewTK7tavXNQ=",
  "v-b7771c977d/audio/find06.aac": "sha256-QalshojJtnVtn3q+yL4o0f5EIdRDx1JgTPkoZAAfIK4=",
  "v-b7771c977d/audio/letter06.aac": "sha256-RC6qzpmPRnGHUscOMbEc4fV3vXMEk2wNvjgkrH8s+DE=",
  "v-b7771c977d/audio/word06.aac": "sha256-ogpCyK98HN0jJsOFyMx3HG73WTNSzp2UrdlDJ/dkjvg=",
  "v-b7771c977d/audio/first06.aac": "sha256-nFX1bmAnEsVaT4IBnB+IDS7WJ0qbx3MRSjrrTtJSm44=",
  "v-b7771c977d/audio/find07.aac": "sha256-TGKTUnrTJAx0AwreJB3fKSTrJ1uUELYbQy0aOAUSUOg=",
  "v-b7771c977d/audio/letter07.aac": "sha256-WzFYhnp4ilPyG4Y6W1CE9zBV67iJ+lVDOD0wNkpCQS4=",
  "v-b7771c977d/audio/word07.aac": "sha256-P9YYE+Gnya7n2oJwSYyovZJy17hIKfVvyNEiHLZDQi4=",
  "v-b7771c977d/audio/first07.aac": "sha256-T2eddGk3ag+gMjh8vjbwh+jrVl8OqHd0pK0lFWeG4zs=",
  "v-b7771c977d/audio/find08.aac": "sha256-/z4+DtdfyY9KdE4Zm6PnOkzuCZ7p+6oV809pj7+pXY8=",
  "v-b7771c977d/audio/letter08.aac": "sha256-a7yv258ghREuk/xzSWD2Z+zOQcimOfg7yR85KmX8/4I=",
  "v-b7771c977d/audio/word08.aac": "sha256-QisXrjMlHlLEqKa0hn64pJ/cCunp/OOAqgnfGEvC5eA=",
  "v-b7771c977d/audio/first08.aac": "sha256-olAjVHK4HaEnR5e+GuqWBKUrCw9Q/g13poNjvJy4n6E=",
  "v-b7771c977d/audio/find09.aac": "sha256-CJe2inQxprh8BwUtdo5txOOSu5oi9FDV3MS0OVCMJMM=",
  "v-b7771c977d/audio/letter09.aac": "sha256-DKMJYULyIBl1hz5w206QgFk8uvy6KRIHNQgJp78bjAQ=",
  "v-b7771c977d/audio/word09.aac": "sha256-Av6l1TS7x3PkDzZ9HGr+uUrK/wgtOFMcXJOZJotYSWw=",
  "v-b7771c977d/audio/first09.aac": "sha256-OWB5oUri6u1oWJ0L4rakgLyXvY9m9mtP6YQnMYhvsFQ=",
  "v-b7771c977d/audio/find10.aac": "sha256-AmuAEc8tSx4PFR+SUPedpBtFI7nh4ziccj6UYu/7yJk=",
  "v-b7771c977d/audio/letter10.aac": "sha256-R5fmVLUqOmKabv08QQlvxRSRnDZXxixSLHB3orBFS/8=",
  "v-b7771c977d/audio/word10.aac": "sha256-RCyhK5IRldRUZSluUg/Nzp3588o0xYidMirh6ScSjXM=",
  "v-b7771c977d/audio/first10.aac": "sha256-GMzYZOp6ikM4FPKMnmk2AayUMJ2geRwAMhsinI8STAs=",
  "v-b7771c977d/audio/find11.aac": "sha256-75kaPyo+BbDuCmNXN6d1ZFFLaejEkz6wKzRVV9yO2gQ=",
  "v-b7771c977d/audio/letter11.aac": "sha256-h7azqrmJX7NGYCdnyHMgnLnwFVrx2EhiHh8rZU7/EJk=",
  "v-b7771c977d/audio/word11.aac": "sha256-OhZcQn3lTbMM/IgO/6GJKRp7pGr8D2Dk27BtOUGK87g=",
  "v-b7771c977d/audio/first11.aac": "sha256-2DJj+a8aQ/4QsW8yLzdqc48sHCGJRHxeA4PgAf6Y9Zo=",
  "v-b7771c977d/audio/find12.aac": "sha256-6l8pUh+qw7O6oYult35yl+ydpDaw64C9wyn3KmLqfmU=",
  "v-b7771c977d/audio/letter12.aac": "sha256-FrWZ8MSRad+ZlkWv4ZocBo+ejjEBxQ1FEoieOy316Ys=",
  "v-b7771c977d/audio/word12.aac": "sha256-D8U01deJ2+30qVZOHqov2amdtFkBkUBZqtN+oBtHODI=",
  "v-b7771c977d/audio/first12.aac": "sha256-Q6zs+EmkWK60DaOk/5YICyXIvERsh8JwehXshxox2dc=",
  "v-b7771c977d/audio/find13.aac": "sha256-9r5KGvAwrJ0l6cm0I/RlKJ4AzPf76RG5OmVRb9pSNW0=",
  "v-b7771c977d/audio/letter13.aac": "sha256-evqjKKdRaByCZn4wNT544xHGPcKfV+1aNTyxq1zz9jI=",
  "v-b7771c977d/audio/word13.aac": "sha256-Owbq32nWGfyHUAG/lQT1UaNZpHBjAPdqNNyBsPE5ugg=",
  "v-b7771c977d/audio/first13.aac": "sha256-zKdcPDK33ssSO/sx5hN/RkkE51fQvm29k2ltK96jbd8=",
  "v-b7771c977d/audio/find14.aac": "sha256-ZLmW/gyREynUd7Ed7NpnRXiq/jk76YSj4PJkYdC+S70=",
  "v-b7771c977d/audio/letter14.aac": "sha256-gHqNt35U9RLFY3ANJKHYN9eh9/jo0R3crk7UyHlQ8yQ=",
  "v-b7771c977d/audio/word14.aac": "sha256-6RbE5CbY+FJzQTosAb7dIMeuU9R2+j01uwyROmCeIsA=",
  "v-b7771c977d/audio/first14.aac": "sha256-2HLgY746u1dZIiHKROBYNsDCl0Tf1ig4h6XzQWeWF20=",
  "v-b7771c977d/audio/find15.aac": "sha256-V1+wIfN6PXM2Kz7uWPBRZ7PEWrkTLSqUM+HxKXvKM0c=",
  "v-b7771c977d/audio/letter15.aac": "sha256-/YahmHbfELGWhNPmCdA481H3aFzTYyLEs1j1wjqOcUU=",
  "v-b7771c977d/audio/word15.aac": "sha256-P3MvTFgpb2dh1fOtXZWj/SZUJGF0OzCLDUVGSzXFrsw=",
  "v-b7771c977d/audio/first15.aac": "sha256-FFNr0wPAHfb8VJy2F4YcjwnGU8CiEleXL14hx0N8QK0=",
  "v-b7771c977d/audio/find16.aac": "sha256-Zyu4gp4wvOQRM84oF5phRJONYkw9jn3Lma6fv8G1RAs=",
  "v-b7771c977d/audio/letter16.aac": "sha256-92fyJC479M9PBCd2K3hDpz4Lllvifjd6ZzY37pyouw0=",
  "v-b7771c977d/audio/word16.aac": "sha256-esOyuxy04xGbob5gS0VaxuxumQ/Im9cl6+4Kq8wT/NA=",
  "v-b7771c977d/audio/first16.aac": "sha256-miK3OcBJ5hoSqd8bdFoG1RzCvxaOHqt4APKo4KfBExk=",
  "v-b7771c977d/audio/find17.aac": "sha256-pLyg9+Pbb1Zr+hjPD4j2BTPzU4Pl2gcQvA3I5aLyNL0=",
  "v-b7771c977d/audio/letter17.aac": "sha256-rd3pWKFp+kpbw2WQLhvifbZerXkVaE2hr20cFbgEu7o=",
  "v-b7771c977d/audio/word17.aac": "sha256-zPeo/axRgVaujXFfZINYa8SNM/OGVKyGPfwjFLoUF0s=",
  "v-b7771c977d/audio/first17.aac": "sha256-LlNY+p/TNp+36qXVTe2FYpKIiBHqJanXYLtHMH+zWqQ=",
  "v-b7771c977d/audio/find18.aac": "sha256-KCfg4xkmq559VwUj1X+RUp7A0VevbDq7EzqBMKgo7N4=",
  "v-b7771c977d/audio/letter18.aac": "sha256-n1n59L4nBJSMQWNaDgXxpD1mu9W2tNt/ZqKptDs8hJo=",
  "v-b7771c977d/audio/word18.aac": "sha256-Ac+C3uUloJNFNOgLGvDrtzKLlsvA9JalJkBQ2j+JuoA=",
  "v-b7771c977d/audio/first18.aac": "sha256-GWjXbB5k0DPP+RI91sxfuGB6HiHGQeri0xPo0k2lpnQ=",
  "v-b7771c977d/audio/find19.aac": "sha256-kqboEU7P4Ou6/KV4DNeAXFadSA79H73iSwVn2eXGdqs=",
  "v-b7771c977d/audio/letter19.aac": "sha256-eiD2HBBGaQHELwdh/N3kU1ARNIX35pSVd7qNJ8JNgyQ=",
  "v-b7771c977d/audio/word19.aac": "sha256-3BPJQyNBAXEXgFgHUxNInfieuD9GYc3grBZxlpEuH90=",
  "v-b7771c977d/audio/first19.aac": "sha256-Ng7q1Mb367NC3A5aj64eUAqFH3wXoQC6Yc5wvFWrHLA=",
  "v-b7771c977d/audio/find20.aac": "sha256-pU+zeLnwLwNiapzEwgaQg/M8O0FaiiLqTB7QPeD7ZbY=",
  "v-b7771c977d/audio/letter20.aac": "sha256-6QkaOJbthTpKQKAuhsABPgj/9g+nw9UOhvjeeb7I7B4=",
  "v-b7771c977d/audio/word20.aac": "sha256-sP6cxiMkIRiroBvp1m2uXXYuDwUEQeDWMO75osQs/T0=",
  "v-b7771c977d/audio/first20.aac": "sha256-Q4veHv6s4FtqUFnWN0yUl5vaLol624fMQkOcpVz6x0w=",
  "v-b7771c977d/audio/find21.aac": "sha256-qbST3DvxaRgBpNB2vfoTjxNMp5JtuPlfiMn2JtWN6BE=",
  "v-b7771c977d/audio/letter21.aac": "sha256-WyP4SKp0/vFc+DVYqX4rBnx4FtckweCbQxRwUmeYjv0=",
  "v-b7771c977d/audio/word21.aac": "sha256-vLyK+dHX2olVrfa7ViV9yt1FnLVoTSVwKxrknuiXxrQ=",
  "v-b7771c977d/audio/first21.aac": "sha256-FhD5LZtFYLhkbFk0cHyydkl/nFo1FElk81esNh6ShCM=",
  "v-b7771c977d/audio/find22.aac": "sha256-0yQGbKyUZ6fjLmhPGDU+LS+6i7KMUSSWZ6gu+1auRd0=",
  "v-b7771c977d/audio/letter22.aac": "sha256-Hrg3w6BM7FkPqO/H+otmYer1C5EdjmVshfyjJqIL1s4=",
  "v-b7771c977d/audio/word22.aac": "sha256-OsmPUyAFOMvvrulXs7SJHgCWEilVjR9TgEFvQuSqJB8=",
  "v-b7771c977d/audio/first22.aac": "sha256-C5ZHapoi6/6ZJ793yiRryCFZvZbHG6SxsksvncAMXZ0=",
  "v-b7771c977d/audio/praise1.aac": "sha256-AxeW55T5+RGRVFaixlT8nBnz/qjm9nqtxfD2mWs9qi8=",
  "v-b7771c977d/audio/praise2.aac": "sha256-lFb3U9D1QwFHEaeD1WmRA9UeTmDSnO42FO17WPuPCak=",
  "v-b7771c977d/audio/praise3.aac": "sha256-fHdDWQKqmjihRVP6QaQwA/2HRyr4noEsPqfdFNoeoOI=",
  "v-b7771c977d/audio/praise4.aac": "sha256-sAz5B+7ukUtbC2aURSo2RpEOS9rKKOTETjoAS5au6YM=",
  "v-b7771c977d/audio/almost.aac": "sha256-opIWrF9ByTvcOmmRYoWNmTnvUZtvajSkIwkHHvBL17o=",
  "v-b7771c977d/audio/lookAgain.aac": "sha256-aM8ug8i6y4+J1VQ0nRV408cdsMsYPGBuHU3hwbCBhtg=",
  "v-b7771c977d/audio/hint.aac": "sha256-pMk1CnMJwfRhMlVO1hbyCo85woNPHv1osXn9xlGwl74=",
  "v-b7771c977d/audio/pageDone.aac": "sha256-XIsmQaeYu/Sc+Uvbot4NuMVvnmLKs81U5ba/vbMdAIw=",
  "v-b7771c977d/audio/another.aac": "sha256-FMcs/TyDLQXO+1LAXs9Jtz3HVQl/EeS+ndoH4U12jsI=",
  "v-b7771c977d/audio/bye.aac": "sha256-SEtbJnckD96Bgo8NPMU9E8O+K4fW85RziTCiF1tzfuo="
 }
};
const NAME = 'kids-book-'; // this address is shared with other games: touch only our own
const CACHE = `${NAME}${FILES.version}`;

// Takes over at once. An open page is not disturbed: it has already loaded all
// its files. Waiting for a message from the page instead is not reliable: Chrome
// sometimes never lets the waiting version in.
self.addEventListener('install', (event) => event.waitUntil(store().then(() => self.skipWaiting())));
async function store() {
  const cache = await caches.open(CACHE);
  try {
    await Promise.all(
      // A file that does not match its fingerprint fails here, and the old version stays.
      Object.entries(FILES.list).map(async ([path, integrity]) => cache.put(path, await fetch(new Request(path, { cache: 'reload', integrity })))),
    );
  } catch (e) {
    await caches.delete(CACHE);
    throw e;
  }
}

self.addEventListener('activate', (event) =>
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(NAME) && k !== CACHE).map((k) => caches.delete(k))))),
);

// Asked by the page, which reloads itself when its own version is older.
self.addEventListener('message', (event) => event.data === 'version' && event.ports[0]?.postMessage(FILES.version));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const home = new URL('./', self.location.href);
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== home.origin || !url.pathname.startsWith(home.pathname)) return;
  const path = url.pathname.slice(home.pathname.length).replace(/(^|\/)$/, '$1index.html');
  if (!Object.prototype.hasOwnProperty.call(FILES.list, path)) return;
  event.respondWith(caches.open(CACHE).then((c) => c.match(path)).then((hit) => hit || fetch(request)));
});

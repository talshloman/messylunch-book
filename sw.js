// Keeps the game on the device, so it opens without a connection.
// tools/build-web.mjs fills in the list: every file with its SHA-256.
// A version is stored complete or not at all, so old and new files never mix.
const FILES = {
 "version": "4af10da14912",
 "list": {
  "index.html": "sha256-lmq7Q8PXfwQOsk3Ktl62BOf0PW7VUT897+ped4Mqz+E=",
  "privacy.html": "sha256-nprrCm1BSS7hM9zTNYoW55UmFxNVi2jkYKcNhIjYeNc=",
  "reading.css": "sha256-67Jz3rk8eHK3jCe970QnxDvrXsIKej709ypT0Jvo8L8=",
  "site.webmanifest": "sha256-BoGIp0/m5HuVDTuQuOTom26+BdzlycvAIgiDKXwZEzY=",
  "icon.svg": "sha256-SfTGuIhrVP2jO+0Sgluwyg2i8dGz8oibFG+sCp1ljCU=",
  "icon-192.png": "sha256-fU8ruAxC97RRimNBlQK5nLmVAEVbaAsBYQ110szP00I=",
  "icon-512.png": "sha256-/5b8ZWnM57AIlVi16eS+Fg6kRLRUuXK4K8w14jU/q8U=",
  "icon-maskable.png": "sha256-hHDCP8Qb1YDman+7ziPXvNJJ32TSQHdCT2XCfwBrAxE=",
  "apple-touch-icon.png": "sha256-2EYtFeVTFHY78FbEKEiqKcERYf7jM6RYxpEUuQ6P6Ro=",
  "v-d9c698eca2/styles.css": "sha256-axScbmZnb4bMAasRrsV9iQgT9+Y5vBrQNN3EFqbJuAo=",
  "v-d9c698eca2/src/config.js": "sha256-dVzj8T8KZB1Da8qymeJ/Qp6S4weO9N+AcRAxVOZ1JPM=",
  "v-d9c698eca2/src/install.js": "sha256-ZYnmxJovyZ8eboCzLB4JqW1PqOcexYajz9J2h45zR1o=",
  "v-d9c698eca2/src/lines.js": "sha256-8M4KwZFxzfRyg4XPL/FAudmvVI0chY6VBKUrjwAWC7A=",
  "v-d9c698eca2/src/main.js": "sha256-NEnN8lHyyOI9o4PhHWfzVwQxlNma9atRGu8F+9Bc2Q4=",
  "v-d9c698eca2/src/narration.js": "sha256-AnnOKPMjtMdvXBKOPbht7AxWZ5ybeL8vnOUwy1eST2M=",
  "v-d9c698eca2/src/pictures.js": "sha256-qDOEXcxqKT8vuhcGgyZGPGIkUx57rlF+nkRvNhB81E4=",
  "v-d9c698eca2/src/progress.js": "sha256-XRcszBQ94rXNFhMgyY45ML/6RT2O2IlaQ2N/yx008OI=",
  "v-d9c698eca2/src/questions.js": "sha256-jlmzNi0+OhTJdv6dJb4eFOgB0kVSjFLSrusz8nm8SIs=",
  "v-d9c698eca2/src/sound.js": "sha256-Bv0Mi7G03N2+Jsy8LmLP3oxpJScKFfiuIzQNMxFl/v8=",
  "v-d9c698eca2/audio/welcome.aac": "sha256-T72dBW2h7QIRJ2lllErgcngUzvtBOyweZ5ISU+jvgRM=",
  "v-d9c698eca2/audio/choose.aac": "sha256-G3kqUpRYP84FRELnLjUdBXXmh7eRmxB38Sgzr0JYl9I=",
  "v-d9c698eca2/audio/math.aac": "sha256-w0TEZOijE4GUfrynkJES3naqqvSz4fd9DRA706VENK4=",
  "v-d9c698eca2/audio/letters.aac": "sha256-I9n7nnGmze8P2WdiYSfQOtlS+kMzYzi3nwD09r2Fcj0=",
  "v-d9c698eca2/audio/book.aac": "sha256-AgXmXw8WiH81T+p3rOXSBM/loGnHSN4mlt1ps3EjREI=",
  "v-d9c698eca2/audio/n1.aac": "sha256-cdeVlAfmwZZgyAOUZAy/JwynJPBnbNiGhMENtIPcGxc=",
  "v-d9c698eca2/audio/n2.aac": "sha256-BCnuy++WZ5jRJ/mtwoiLJyy1t8zk/Rk7hEfsoq/e+S4=",
  "v-d9c698eca2/audio/n3.aac": "sha256-aYxRegTcOMhoykWd9Aw4k2noQSoU9yvgo/xgNhrX2pA=",
  "v-d9c698eca2/audio/n4.aac": "sha256-NuYrCM/Kr5T0eEVh+xENppxTp7pYtwwdxWP8zTShbz4=",
  "v-d9c698eca2/audio/n5.aac": "sha256-5SteCyQkN9hG70PdcKySqRLtXetHHF1cnrAqQune1to=",
  "v-d9c698eca2/audio/n6.aac": "sha256-2msE6VG5ldavD06lCMMgNOH23WGKWiUh3X7tTN2Apqc=",
  "v-d9c698eca2/audio/n7.aac": "sha256-xIf0z/LxsZ7KySggfQhqKhSpJNpfVPen8+KaSitVB2o=",
  "v-d9c698eca2/audio/n8.aac": "sha256-4Se/c8pOWXwLF3TjfLBJO0W6b51A2LMYpxalIN1jyug=",
  "v-d9c698eca2/audio/n9.aac": "sha256-FLrFlYhKV0s7VPA7p1Su5HX7OCbg4DhlUtXwlDdDqIg=",
  "v-d9c698eca2/audio/n10.aac": "sha256-x+02dABn6fyDwOwxoS4vqJHmCjXCWQaZY6a4W9kXRbU=",
  "v-d9c698eca2/audio/count.aac": "sha256-RcJ6caBCkSC69LGdmP2ihR9u0ZNkqrA6gkAlzKY+G10=",
  "v-d9c698eca2/audio/matchNumber.aac": "sha256-2iDlvC+VtO2V9VYXsJ+H+VEK4aPoD2jnpJ8Jf1AohB4=",
  "v-d9c698eca2/audio/more.aac": "sha256-9M347bkN3tArX7b3uVMm7ZWIH2Ny1/QUS2xHzc7TApk=",
  "v-d9c698eca2/audio/sum.aac": "sha256-V1Y1LnKuG7rbjtbjh9sBpx6v7PB7uBiwWSyB0hHMiV8=",
  "v-d9c698eca2/audio/matchLetter.aac": "sha256-kRdSfSZoK9T78uyDnhVDJmSFn7JYqYx0NHgmid9sZ9I=",
  "v-d9c698eca2/audio/matchPicture.aac": "sha256-5hq/K7m8tXIXnEhppGFJnM2BBO59QcMf3LopeZzWgGQ=",
  "v-d9c698eca2/audio/find01.aac": "sha256-1QqaNyWuxhK1PTt+qlX/MYO3m+5kvo47AJE5qFvvj7A=",
  "v-d9c698eca2/audio/letter01.aac": "sha256-tG679rvz+7VFD25YG8knurXouNa5UlSYJAm/Fd4a4P4=",
  "v-d9c698eca2/audio/word01.aac": "sha256-FHvmVEuavtcShKcFCs9BrY4FhKvPmzqUXqyNT7p9Sxg=",
  "v-d9c698eca2/audio/first01.aac": "sha256-HdAcjr+pipeIHHV9dAzx6tM0ikrsSbdFSzT0o775ETY=",
  "v-d9c698eca2/audio/find02.aac": "sha256-UguR+DrBNCslgw80a2i5UoiR01P+i7ieqyDHN0nvZ9E=",
  "v-d9c698eca2/audio/letter02.aac": "sha256-tZU6xYDip4k9i2y3GPfx6RPNJMv1WESDS70nDUsq3uM=",
  "v-d9c698eca2/audio/word02.aac": "sha256-m5uLwZdTKHMlbq/qk6u6ZItVfu2pBgqiITimSTzjkO4=",
  "v-d9c698eca2/audio/first02.aac": "sha256-IBf5QiOvnlprBqk0fHzKFIqkdIlWHdJIMh1j+fHRSOg=",
  "v-d9c698eca2/audio/find03.aac": "sha256-r5pwCC+6zwYvVmcOzciWd3DD4GabkwJ+tMuYIf0xbtU=",
  "v-d9c698eca2/audio/letter03.aac": "sha256-mssCIgmTy+2YrE7HMaiO0maQ0+9IAGdtUJmu+ZLTEOc=",
  "v-d9c698eca2/audio/word03.aac": "sha256-404b6oY0uOeoq+MHr0kK4pJ5Z6i8HTG7z7htanIenCA=",
  "v-d9c698eca2/audio/first03.aac": "sha256-hRvrVDOkjz/wjeeMaNB97eyYMEhqgI2cLur1iFkcQak=",
  "v-d9c698eca2/audio/find04.aac": "sha256-3TnQRNOYr270cfcbhCvCPPjIba/dqcb3rcuojYSOZhs=",
  "v-d9c698eca2/audio/letter04.aac": "sha256-6UjNKO66yEGQ/ClDWUhsqJPVZdTzoByNiT/uy5VVXRA=",
  "v-d9c698eca2/audio/word04.aac": "sha256-/xZVJl6cU3v74Iew78BT/l6Uc0vHI/ofZ1EhGgqnaOM=",
  "v-d9c698eca2/audio/first04.aac": "sha256-2L2qi4dw5v1tRuze6ZM1eay1rLYB4SwGBVRlmCzskhw=",
  "v-d9c698eca2/audio/find05.aac": "sha256-UN+ZKVeKK4t/A+giGozkhO7Hl8/C/irO7kJbCQC2jYk=",
  "v-d9c698eca2/audio/letter05.aac": "sha256-ZMwKrbqh+7dkPZeHBxmc8yodgKMriYKM4oitFiICNMo=",
  "v-d9c698eca2/audio/word05.aac": "sha256-JM/Dmwp2gfhkDkgqzNmz1X7/bWXr9apsjv08Lmd3P4M=",
  "v-d9c698eca2/audio/first05.aac": "sha256-GAeLTV5im1NuKuy9Qwm/PuOfNpfCy8Ff89vhzMdHjqo=",
  "v-d9c698eca2/audio/find06.aac": "sha256-aRNVzB+JyvRs0C0YHe28T9bAOybYa5ed4GTPz3RDe9U=",
  "v-d9c698eca2/audio/letter06.aac": "sha256-X18LdycKbTtmwMrI03/2daZooU38NwWrNdoUWYqruJc=",
  "v-d9c698eca2/audio/word06.aac": "sha256-SoGd9NAmsegM/S3c3e0Upfa2A99O+YMh+DVlFW+TphU=",
  "v-d9c698eca2/audio/first06.aac": "sha256-8syvEj9vi4x7c3ctT1CF/av8xKYyRlGoXy6HSVI+z+8=",
  "v-d9c698eca2/audio/find07.aac": "sha256-WuZB+jW14OxwmM4CCK/Q5elJjZOPF9qM/UiaasdCca4=",
  "v-d9c698eca2/audio/letter07.aac": "sha256-Tdc6E3ASgYVKK8RgUxdivHhbRPz5Yn+jzT/gK2RMDxc=",
  "v-d9c698eca2/audio/word07.aac": "sha256-D2SNn+D8hTFx7MGNiHO2iEFTh11OhrD7JnKnPb5FXX0=",
  "v-d9c698eca2/audio/first07.aac": "sha256-FXQeIZBjVVMI3wANN5nUSPjzAbvesvSQrPxY0B2zl4M=",
  "v-d9c698eca2/audio/find08.aac": "sha256-vsCnF6290JdoAeE8NtTwDqcY1xFIXREewqNYzoeoYWI=",
  "v-d9c698eca2/audio/letter08.aac": "sha256-b242Hik3VB4IAsOgllg60OndST9g2Y3/C86xOhMbirM=",
  "v-d9c698eca2/audio/word08.aac": "sha256-wXnS8R/oLFnj+tM+O17Gw+JqVtZ0us0l6J3vabS2eNE=",
  "v-d9c698eca2/audio/first08.aac": "sha256-uOnn3cvp6afoFJxyBDl+3LzCMovQdfOVh9XeguqEqTQ=",
  "v-d9c698eca2/audio/find09.aac": "sha256-kLEchlAjodksAtLNbUbRhwGTUtPmrfoATrz/YIo8Qko=",
  "v-d9c698eca2/audio/letter09.aac": "sha256-GqABvZKzFGCZqobDqPD1manyBTDeYwI7pGTuJnvfBtk=",
  "v-d9c698eca2/audio/word09.aac": "sha256-M0Zfg4uabif0Bi3w3ELrna1HSD+tAWvzVPPmdSBUFIM=",
  "v-d9c698eca2/audio/first09.aac": "sha256-JRkkqOPFzF3oYwdphdH6IHpq8o4fUMjwkbThzYQueNw=",
  "v-d9c698eca2/audio/find10.aac": "sha256-Vyz6aaT15OXK9HJ3DVBB33Kqg/qrZPcHYX8Df5XRIN8=",
  "v-d9c698eca2/audio/letter10.aac": "sha256-PZULexvgdJq8gZ39zs4wHZp+DIqRpEJ59SLnjhEeM04=",
  "v-d9c698eca2/audio/word10.aac": "sha256-XlNTSn1wzi1aOyoET1q+r+naLDBbmX06Jvc8v5VyewM=",
  "v-d9c698eca2/audio/first10.aac": "sha256-7dcSZH6bY3PSEw39weerbSspE0p+acbPOhQLuTGetZU=",
  "v-d9c698eca2/audio/find11.aac": "sha256-4yxSMsGfRfNookFNStxIjlZWLV/ddR6vHfS/TSnybOA=",
  "v-d9c698eca2/audio/letter11.aac": "sha256-S3J0bc+Fr8SOLeC5166bhxCoO2ol6r+ZBxgMBdAkQz8=",
  "v-d9c698eca2/audio/word11.aac": "sha256-4L/3QQivywmQSLaPupL266D/BGjFDAqasFdiy9ifuZs=",
  "v-d9c698eca2/audio/first11.aac": "sha256-BoON438iBVQ9MyTWFPfpsJKZG66+xmivRAPbjILisf0=",
  "v-d9c698eca2/audio/find12.aac": "sha256-o+WqJ522FnUl4GdZZCH6zK+ZCoHtacH9mbCDE9XTYeM=",
  "v-d9c698eca2/audio/letter12.aac": "sha256-Kgo/zXtc1Rflxftl1Hjckss5pmfArRzqZN0tkSeXFVs=",
  "v-d9c698eca2/audio/word12.aac": "sha256-X2Ac5r+EHKtdCE0k1RdKbcSggTbbOHaYknU1ctcgLJA=",
  "v-d9c698eca2/audio/first12.aac": "sha256-1Ky1uy0oeznN2LS3sjzJqC1C1Gd5xzxSsOfbaf0PSpA=",
  "v-d9c698eca2/audio/find13.aac": "sha256-lBrQzd4hI4BW/wNVYWQLq1Sf3YTDmhohlbuPyoO7zeY=",
  "v-d9c698eca2/audio/letter13.aac": "sha256-5vGvz7G5x3fJ+t7gZ45MlLcuQpdt216JxczrBfhgZKU=",
  "v-d9c698eca2/audio/word13.aac": "sha256-w5HOqQHhYn6lAzvM8Y5UfmF/AYed6JfS59HJU4hsq7M=",
  "v-d9c698eca2/audio/first13.aac": "sha256-kHkzfwV/DzgfhGwvLhafT+2oAcgMr2xqEa2W4cSE9z4=",
  "v-d9c698eca2/audio/find14.aac": "sha256-6YdFHbZqnGVFc1JjcpjxFi95hSZS8KjB9ShOPauQvFI=",
  "v-d9c698eca2/audio/letter14.aac": "sha256-Jq6aIGlZiNOZz+Nd2hbZrf1AbzVZKutxd2nq8V+hHOY=",
  "v-d9c698eca2/audio/word14.aac": "sha256-c5XWX6WWDn4+JdfF/dGFjRWfQVDzU2SsmG0uAtsbr8k=",
  "v-d9c698eca2/audio/first14.aac": "sha256-J4HOHhyb4Iekb6f2d5cVoMNb/QMqer3Z/oansglILTA=",
  "v-d9c698eca2/audio/find15.aac": "sha256-VbPnlUBiO1VUSK0bV2wjjUl0q8bh42zhOVM9GD8rxUs=",
  "v-d9c698eca2/audio/letter15.aac": "sha256-ot9yzy2RxEwdao91V2VrPQj0xjA2TjX2uP83BmLoqYg=",
  "v-d9c698eca2/audio/word15.aac": "sha256-p1nBgCawxrPf+8ebMg//10LMcAC8WRwA6MJk77GAoqA=",
  "v-d9c698eca2/audio/first15.aac": "sha256-4gyaO0MlNMi6NgcVrsFU5TnqiczOW7Sx6VMIvvDFt1M=",
  "v-d9c698eca2/audio/find16.aac": "sha256-vM9LjkLYIWrAMH5hx5A9MAflM/J8wsonkT9QkGAIdVY=",
  "v-d9c698eca2/audio/letter16.aac": "sha256-twQ8HenzGuCxs4o42YJM+fZfpudCSdQGMBTGmhXiuUA=",
  "v-d9c698eca2/audio/word16.aac": "sha256-p2sPzk/UO0aaVJWva+5LLINICBs7xwXM7o63X1bHye4=",
  "v-d9c698eca2/audio/first16.aac": "sha256-9ZGcrekwLxpAoc954LiwaIk/5sYpRV68AgGX9bsf3sI=",
  "v-d9c698eca2/audio/find17.aac": "sha256-Y5tuLTY5jeAbeM3X/el4PheFXO3pSp5otuD16pqYz8g=",
  "v-d9c698eca2/audio/letter17.aac": "sha256-dzueltAH7l0k5qn6aGcr0IdqIzgYNaV1HkLgwn5siRM=",
  "v-d9c698eca2/audio/word17.aac": "sha256-UCwximy1kPOsxj3DZ0WVrgQ2lRrfUpOmd0klHNm/MuM=",
  "v-d9c698eca2/audio/first17.aac": "sha256-31sW4okKFYaUF5j1GVK/+ysNQ402bZoZGkJHJ+M3ZK0=",
  "v-d9c698eca2/audio/find18.aac": "sha256-85Oj51VczCqT9dmkRlX3XnrP2yfGdbtD+GrDm8dxCZA=",
  "v-d9c698eca2/audio/letter18.aac": "sha256-slFJuZ5dHXsL075NasLi+zJJSoJlgzsUyHyN49l1cUg=",
  "v-d9c698eca2/audio/word18.aac": "sha256-DbFQ/wMWXMPA7lRSqJM0sKjnar6R4xEJHu7bBrzlsJw=",
  "v-d9c698eca2/audio/first18.aac": "sha256-0R+uoMRCQ7UPJ6fgNA6o91E20xZA6xwrnxpsZH2eaZo=",
  "v-d9c698eca2/audio/find19.aac": "sha256-AwAEh1zbNk6EAu/vlRun7Pu/caaXjvX1p4gN89sOE6M=",
  "v-d9c698eca2/audio/letter19.aac": "sha256-7PFXrUHQRtqiqQZF0lOPU+C2zG/9nNNyZNe6UmJucYU=",
  "v-d9c698eca2/audio/word19.aac": "sha256-6Y1ID+8oz63T+uOLyrnLrF2+W1Q8VDCRQ3VPj0ST+dw=",
  "v-d9c698eca2/audio/first19.aac": "sha256-yB4GRTI/S1vpqE1B+d7bdx0ahTQ+D+8YeOuVRRADzis=",
  "v-d9c698eca2/audio/find20.aac": "sha256-d1+mlVKx36Gv1+ICVocF1h/79gBT5j/XZW5YkCr+SiM=",
  "v-d9c698eca2/audio/letter20.aac": "sha256-VLkSNEi1ld5abaYZVnFN0YcWXXjbQAWyu97zDKM8Kxs=",
  "v-d9c698eca2/audio/word20.aac": "sha256-n1TpTVllPQbyHB0tCEwLRJg9haH6ozfR7wJkUY5Ijn4=",
  "v-d9c698eca2/audio/first20.aac": "sha256-cqTQ0jOyfLF64wt9LfATnDx7T+jQdQC5vwg8bXvpsGA=",
  "v-d9c698eca2/audio/find21.aac": "sha256-4T65CNnrN4JpwR0MpYST9b4YcDKWsiGf2t3hffD6B/M=",
  "v-d9c698eca2/audio/letter21.aac": "sha256-oGOB8IktxIygQeRMOXTmrODYXTiuEEIt9N0wVDVp9sc=",
  "v-d9c698eca2/audio/word21.aac": "sha256-HVsX0WlN4D/bs4L1UZqexRAXXb65q5Cb7mK4bMuXfzo=",
  "v-d9c698eca2/audio/first21.aac": "sha256-Kb/dFPg0lNps8pR6mVVmCBKbU2CX9DLSYiqAq/oR0fI=",
  "v-d9c698eca2/audio/find22.aac": "sha256-bq02trfPX7tc+D1ME4sxORsiYFTgzMrxXrZ2SS1J91A=",
  "v-d9c698eca2/audio/letter22.aac": "sha256-HBi1MnKxxXWUo2akgnMSMWRnwauAuOgQK1gmWMpqs5s=",
  "v-d9c698eca2/audio/word22.aac": "sha256-JHKQiugzRiBacP1Sgfh4gHkxOfeVbMvqoKqicJPbezQ=",
  "v-d9c698eca2/audio/first22.aac": "sha256-fRyHJkfx19PLsWmBCgxpwaDymTk/FPiQNqgaO7DdNVA=",
  "v-d9c698eca2/audio/praise1.aac": "sha256-UaHgKMPrXX0Pb3gJUD6NDDq41KJTcWf25EMU+Z39ung=",
  "v-d9c698eca2/audio/praise2.aac": "sha256-ihiLzylwEJv12BqnveOJ2gCsk0kEDnCJjGBly3ydZgg=",
  "v-d9c698eca2/audio/praise3.aac": "sha256-Z43kvMCAjej0RppRT3u81QHqeqG6trIaxy5mPu2TO3M=",
  "v-d9c698eca2/audio/praise4.aac": "sha256-ipZNKbA5BwyJuCUpp4ROBTrqiPt3KaMyq0stM9m1244=",
  "v-d9c698eca2/audio/almost.aac": "sha256-g0oBYxEW5I1KI1lffiGcqQ4Wy1c+EygvsZTGz2GQMfU=",
  "v-d9c698eca2/audio/lookAgain.aac": "sha256-ztv2xo/+NLG3JHwrFzN4D/0jcrrBpZ9IfEBM8W6OlZU=",
  "v-d9c698eca2/audio/hint.aac": "sha256-2NIR1vVKwrfyOe3CsbzT1+me8OMrkoVyXpgqb6sgZcI=",
  "v-d9c698eca2/audio/pageDone.aac": "sha256-fmnPODvZPuRnE+zMa3PthDIH3ouQc7mlhi+uuV8iEIo=",
  "v-d9c698eca2/audio/another.aac": "sha256-ECeNlfikoKkTkoF3roqmPi150JgaNZuJ1il3GdCA/68=",
  "v-d9c698eca2/audio/bye.aac": "sha256-MLRFAZ/IxGBWT2yilTV/8TECQ3aBtpCJI/NaaN0wbg0="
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

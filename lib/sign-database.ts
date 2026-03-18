// This is a mock database of sign language GIFs
// In a real application, this would be fetched from a real database or API

interface SignDatabase {
  [language: string]: {
    [word: string]: string
  }
}

// Mock database of sign GIFs
const signGifs: SignDatabase = {
  asl: {
    hello: "/signs/asl/hello.gif",//
    bored: "/signs/asl/bored.gif",//
    bye: "/signs/asl/bye.gif",//
    brisk: "/signs/asl/brisk.gif",//
    confused: "/signs/asl/confused.gif",//
    cupid: "/signs/asl/cupid.gif",//
    fire: "/signs/asl/fire.gif",//
    happy: "/signs/asl/happy.gif",//
    impresed: "/signs/asl/impredded.gif",//
    goodbye: "/signs/asl/goodbye.gif",//
    thank: "/signs/asl/thank you.gif",//
    please: "/signs/asl/pleasee.gif",//
    sorry: "/signs/asl/sorry.gif",//
    yes: "/signs/asl/yes.gif",// 
    no: "/signs/asl/no.jpeg",//
    help: "/signs/asl/help.gif",//
    learn: "/signs/asl/learn.gif",//
    name: "/signs/asl/name.gif",//
    good: "/signs/asl/good.gif",//
    bad: "/signs/asl/bad.gif",//
    love: "/signs/asl/love you.gif",//
    friend: "/signs/asl/friend.gif",//
    family: "/signs/asl/family.gif",//
    work: "/signs/asl/work.gif",//
    school: "/signs/asl/school.gif",//
    eat: "/signs/asl/eat.gif",//
    drink: "/signs/asl/drink.gif",//
    home: "/signs/asl/deaf.gif",//
    time: "/signs/asl/time.gif",//
    what: "/signs/asl/what.gif",//
    sad: "/signs/asl/sad.gif",//
    angry: "/signs/asl/angry.gif",//
    mother: "/signs/asl/mother.gif",//
    father: "/signs/asl/father.gif",//
    brother: "/signs/asl/sister.gif",//
    sister: "/signs/asl/brother&sister.gif",//
    whatisyourname: "/signs/asl/what's your name.gif",//
    whatareyoudoing: "/signs/asl/what are you doing.gif",//
    areyouallright: "/signs/asl/are you all right.gif",//
    idontknow: "/signs/asl/i dont know.gif",//
    iwillhelpyou: "/signs/asl/i will help you.gif",//
    pleasehelpme: "/signs/asl/please help me.gif",//
    yourwelcome: "/signs/asl/your welcome.gif",//
    iamfine: "/signs/asl/i am fine.gif",//
    nicetomeetyou: "/signs/asl/nice to meet you.gif",//
    areyouhearing: "/signs/asl/are you hearing.gif",//
    iunderstand: "/signs/asl/i understand.gif",//
    idontunderstand: "/signs/asl/i dont understand.gif",//

  },
  isl: {
    hello: "/signs/isl/hello.gif",
    thank: "/signs/isl/thank-you.gif",
    please: "/signs/isl/please.gif",
    sorry: "/signs/isl/sorry.gif",
    yes: "/signs/isl/yes.gif",
    no: "/signs/isl/no.gif",
    help: "/signs/isl/help.gif",
    learn: "/signs/isl/learn.gif",
    name: "/signs/isl/name.gif",
    good: "/signs/isl/good.gif",
    bad: "/signs/isl/bad.gif",
    love: "/signs/isl/love.gif",
    friend: "/signs/isl/friend.gif",
    family: "/signs/isl/family.gif",
    work: "/signs/isl/work.gif",
    school: "/signs/isl/school.gif",
    eat: "/signs/isl/eat.gif",
    drink: "/signs/isl/drink.gif",
    home: "/signs/isl/home.gif",
    time: "/signs/isl/time.gif",
  },
}

// Get the GIF URL for a specific word and language
export async function getSignGif(word: string, language = "asl"): Promise<string> {
  // Simulate a small delay to mimic API call
  await new Promise((resolve) => setTimeout(resolve, 300))

  // Normalize the word (lowercase, remove plurals, etc.)
  const normalizedWord = word.toLowerCase().replace(/s$/, "")

  // Check if we have a GIF for this word
  if (signGifs[language] && signGifs[language][normalizedWord]) {
    return signGifs[language][normalizedWord]
  }

  // If we don't have a specific GIF, return a placeholder
  return `/placeholder.svg?height=600&width=600&text=${encodeURIComponent(word)}`
}
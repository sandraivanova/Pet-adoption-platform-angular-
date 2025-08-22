import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PetDetails } from '../model/PetDetails';

@Injectable({
  providedIn: 'root'
})
export class PetService {

  private pets: PetDetails[] = [
    {
      id: 1,
      name: 'Max',
      type: 'Dog',
      breed: 'Golden Retriever',
      imageUrl: 'assets/images/kucinja/ff.jpg',
      description: 'Max is a strong and energetic dog with a loyal and protective nature. He\'s always ready for adventure and loves to play fetch or go on long walks.Max is smart, quick to learn new tricks, and is very affectionate with his family. Despite his strong build and sometimes serious demeanor, he\'s a big softie at heart who enjoys cuddles and being close to his loved ones.',
      age: 10,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 2,
      name: 'Stormi',
      type: 'Cat',
      breed: 'Siamese',
      imageUrl: 'assets/images/macinja/Siamese.jpg',
      description: 'Stormi is a graceful and mysterious cat with a soft, velvety coat in shades of grey that perfectly matches her name. Her striking eyes, often a deep green or amber, seem to hold a quiet wisdom, making her a captivating presence in any room. Stormi is calm and composed, preferring to observe the world around her with a watchful and curious gaze. She has a gentle and affectionate nature, often curling up next to her favorite person for a cozy nap or softly purring as she enjoys a quiet moment of companionship. Stormi\'s tranquil demeanor and loving heart make her a comforting and cherished companion, always bringing a sense of peace and warmth to those around her.',
      age: 5,
      gender: 'Female',
      location: 'Los Angeles',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 3,
      name: 'Rocky',
      type: 'Rabbit',
      breed: 'Lop',
      imageUrl: 'assets/images/zajcinja/holandlop1.jpg',
      description: '\n' +
        'Rocky is a charming Lop rabbit with a lovable and endearing personality. His distinctive lop ears give him a sweet, droopy appearance that perfectly complements his gentle nature. Rocky\'s soft, velvety fur is often a warm, inviting color, and his round, expressive eyes reflect his playful and curious spirit.Despite his playful antics, Rocky is also known for his calm and affectionate demeanor. He enjoys gentle interactions with his family, often seeking out cuddles and soft strokes. His playful side comes out in bursts of energy, whether he’s hopping around in joy or exploring new nooks and crannies. Rocky’s friendly and relaxed nature makes him a delightful companion, bringing both comfort and cheer to those around him.',
      age: 3,
      gender: 'Male',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 4,
      name: 'White',
      type: 'Rabbit',
      breed: 'holandlop',
      imageUrl: 'assets/images/zajcinja/white.jpg',
      description: 'White is a delightful Holland Lop rabbit with an elegant and pure appearance. Her soft, snowy-white fur is velvety to the touch, giving her a gentle and serene look. Her adorable lop ears, which hang gracefully to the sides, add to her charm and distinctive appearance. White\'s bright, curious eyes reflect her playful and affectionate personality.She has a calm and sweet disposition, often enjoying gentle interactions and quiet moments of companionship with her family. White loves to explore her surroundings, hopping around with a sense of curiosity and joy. Her serene and loving nature makes her a cherished pet, bringing a touch of grace and warmth to any home.',
      age: 4,
      gender: 'Female',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 5,
      name: 'Bella',
      type: 'Rabbit',
      breed: 'Lop',
      imageUrl: 'assets/images/zajcinja/holandlop2.jpg',
      description: 'Baby Bella is an irresistibly adorable young rabbit with a serene and sleepy demeanor. Her soft, plush fur and tiny, relaxed body make her look like a perfect little bundle of coziness. Bella loves to curl up in her favorite cozy spots, often dozing off into a peaceful nap. Her gentle, contented breathing and sweet, sleepy expressions add to her charm. Despite her playful moments, Bella finds true joy in snuggling up and resting, making her the ultimate picture of tranquility and cuteness.',
      age: 1,
      gender: 'Female',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },

    {
      id: 6,
      name: 'Duke',
      type: 'Dog',
      breed: 'Bulldog',
      imageUrl: 'assets/images/kucinja/Bulldog.jpg',
      description: 'Duke is a confident and noble dog with a commanding presence. He\'s intelligent, alert, and often takes on the role of protector, watching over his family with a watchful eye. Duke is loyal to a fault, always ready to stand by his loved ones through thick and thin. Despite his regal demeanor, he has a playful side and enjoys a good game of tug-of-war or a romp in the yard. Duke\'s strong sense of loyalty and devotion makes him a beloved companion, always eager to please and protect.',
      age: 8,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 7,
      name: 'Rocky',
      type: 'Dog',
      breed: ' Bulldog ',
      imageUrl: 'assets/images/kucinja/Bulldog2.jpg',
      description: 'Rocky is an adorable bulldog puppy with a heart full of courage and a playful spirit. Despite his small size, Rocky has a bold personality and isn’t afraid to explore new things. His wrinkly face and big, soulful eyes melt hearts instantly, while his stocky little body and signature bulldog waddle add to his irresistible charm. Rocky loves to chew on toys, nap in cozy spots, and snuggle up close to his family. He’s already showing signs of the determination and loyalty that bulldogs are known for, making him a loving and steadfast companion even at such a young age.',
      age: 1,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 8,
      name: 'Sunny',
      type: 'Dog',
      breed: 'Chihuahua',
      imageUrl: 'assets/images/kucinja/Chihuahua.jpg',
      description: 'Sunny is a bright and cheerful dog with an infectious love for life. True to her name, she’s always bringing warmth and joy to those around her. Sunny has a special fondness for the beach, where she delights in walking along the sand and playing in the sea. The feeling of sand beneath her paws and the splash of the waves bring out her playful side, and she’s often seen running along the shore with a happy, wagging tail. Sunny’s love for the outdoors is matched by her affectionate nature; she’s always ready to cuddle up after a day of fun in the sun. Her joyful spirit and love for the sea make Sunny a delightful and beloved companion, perfect for anyone who shares her love of the beach and the simple pleasures of life.',
      age: 10,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 9,
      name: 'Milo',
      type: 'Dog',
      breed: 'French Bulldog',
      imageUrl: 'assets/images/kucinja/French Bulldog.jpg',
      description: 'Milo is a charming French Bulldog with a playful and affectionate personality. His bat-like ears and expressive eyes give him an adorable, curious look that never fails to capture attention. Milo is full of energy and loves to play, whether it’s chasing after his favorite toy or frolicking around the house. Despite his lively nature, he’s also a big fan of cuddles and enjoys nothing more than curling up on the couch with his family. Milo’s loyal and loving disposition, combined with his fun-loving spirit, makes him the perfect companion for anyone who loves a little dog with a big personality.',
      age: 5,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 10,
      name: 'Luna',
      type: 'Dog',
      breed: 'German Shepherd',
      imageUrl: 'assets/images/kucinja/GermanShepherd1.jpg',
      description: 'Luna is a sweet and gentle dog with a calm and loving nature. Her beautiful, expressive eyes seem to sparkle with wisdom and kindness, making her an instant favorite among those who meet her. Luna enjoys peaceful walks under the moonlight, where she can explore and take in the world around her. She has a special love for water, always eager to splash around in a stream, lake, or even a kiddie pool. Whether it’s swimming or just playing in the water, Luna’s joy is contagious. She’s also a loyal companion who loves to stay close to her family, always ready to offer comfort and affection. Luna’s serene presence, combined with her playful love of water, makes her a soothing and dependable friend, perfect for both quiet moments and fun adventures.',
      age: 7,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 11,
      name: 'Finn',
      type: 'Dog',
      breed: 'German Shepherd',
      imageUrl: 'assets/images/kucinja/GermanShepherd2.jpg',
      description: 'Finn is an adventurous and spirited dog with a heart full of curiosity and excitement. He has an infectious energy that lights up any room, always ready for a new adventure or a game of fetch. Finn is smart and quick to learn, making him eager to please and always up for a challenge. With his friendly and outgoing personality, he loves meeting new people and other dogs, making friends wherever he goes. Despite his lively nature, Finn has a tender side and enjoys quiet moments, snuggling up with his family after a day of play. His adventurous spirit and loving nature make Finn the perfect companion for those who enjoy an active and joyful life.',
      age: 8,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 12,
      name: 'Charlie',
      type: 'Dog',
      breed: 'Labrador Retriever',
      imageUrl: 'assets/images/kucinja/LabradorRetriever1.jpg',
      description: 'Charlie is an adorable baby Retriever with a playful and affectionate personality. His fluffy golden fur and big, trusting eyes make him absolutely irresistible. Charlie is full of energy and loves to explore his surroundings, whether it’s chasing after a ball or discovering new scents in the yard. Despite his playful antics, he’s also incredibly gentle and loves nothing more than cuddling up close to his family. Charlie is already showing the signs of the loyal and loving nature that Retrievers are known for, always eager to please and quick to offer a wagging tail and a happy smile. As he grows, Charlie is sure to become a devoted and beloved companion, bringing endless joy to those around him.',
      age: 1,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 13,
      name: 'Zoe',
      type: 'Dog',
      breed: 'Labrador Retriever',
      imageUrl: 'assets/images/kucinja/LabradorRetriever2.jpg',
      description: 'Zoe is a lively and affectionate dog with a bright and playful spirit. She’s full of energy, always ready for a game of fetch or a run in the park. Zoe’s curious nature means she’s constantly exploring, eager to discover new sights and smells. Her expressive eyes and joyful demeanor make her the heart of any home, spreading happiness wherever she goes. Zoe is also incredibly loyal and forms deep bonds with her family, always staying close and offering endless love and companionship. Whether she’s playing outdoors or snuggling up on the couch, Zoe’s vibrant personality and loving nature make her a cherished and irreplaceable friend.',
      age: 11,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 14,
      name: 'Rosie',
      type: 'Dog',
      breed: 'Poodle',
      imageUrl: 'assets/images/kucinja/Poodle.jpg',
      description: 'Rosie is a charming and sweet-natured dog with a gentle and affectionate personality. Her expressive eyes and soft, velvety fur make her incredibly endearing. Rosie loves to be around her family, often seeking out cuddles and attention. She has a calm and loving demeanor, making her an ideal companion for both relaxing at home and gentle outdoor strolls. Rosie’s playful side shines through during games or when she’s happily wagging her tail, but she’s equally content to curl up beside you for a cozy nap. Her loving and loyal nature ensures that Rosie is a cherished and comforting presence in any home.',
      age: 6,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 15,
      name: 'Mochi',
      type: 'Cat',
      breed: 'American Curl',
      imageUrl: 'assets/images/macinja/Bengal.jpg',
      description: 'Mochi is a delightfully lazy and laid-back cat with a sweet and easygoing personality. Her soft, plush fur and round, cuddly appearance make her perfect for snuggling, and she’s always content to lounge in her favorite spots around the house. Mochi enjoys the simple pleasures of life, like basking in a sunny window or curling up in a cozy blanket. She’s not one to exert herself too much, preferring to take it slow and savor every moment of relaxation. Despite her love for lounging, Mochi has a playful side that comes out occasionally, usually in short bursts before she returns to her favorite pastime—napping. Her relaxed and loving nature makes Mochi the perfect companion for anyone who appreciates a calm, low-maintenance, and utterly adorable feline friend.',
      age: 3,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 16,
      name: 'Tiger',
      type: 'Cat',
      breed: 'Bengal',
      imageUrl: 'assets/images/macinja/Bengal2.jpg',
      description: 'Tiger is a striking male cat with a bold, tiger-like coat that showcases his unique and wild beauty. His fur features a vibrant pattern of orange and black stripes, giving him the appearance of a miniature jungle cat. Despite his fierce look, Tiger has a playful and affectionate personality. He’s full of energy and loves to explore, often prowling around the house as if on a grand adventure. Tiger enjoys a good pounce on his toys or a playful chase, but he also has a loving side, always ready to curl up beside you for some well-deserved cuddles. His confident and spirited nature, combined with his stunning appearance, makes Tiger a truly captivating and beloved companion, embodying both the majesty and warmth of his namesake',
      age: 10,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 17,
      name: 'Maple',
      type: 'Rabbit',
      breed: 'holandlop',
      imageUrl: 'assets/images/zajcinja/holandloppp.jpg',
      description: 'Maple is a charming female rabbit with a sweet and gentle personality. Her fur, often a warm, rich color reminiscent of autumn leaves, adds to her endearing appeal. With her soft, velvety coat and expressive eyes, Maple exudes a calm and serene presence. She enjoys gentle interactions and is known for her affectionate nature, often seeking out cuddles and soft strokes from her family. Maple’s playful yet calm demeanor makes her a delightful companion, bringing a sense of warmth and comfort to any home. Her serene beauty and loving personality make her a cherished and beloved member of the family.',
      age: 3,
      gender: 'Female',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 18,
      name: 'Gabby',
      type: 'Rabbit',
      breed: 'English angora',
      imageUrl: 'assets/images/zajcinja/EnglishAngora.jpg',
      description: 'Gabby absolutely loves being pampered and enjoys her grooming sessions, where she gets to be the center of attention. She delights in gentle brushing, which not only keeps her luxurious fur in pristine condition but also gives her a chance to relax and bond with her family. Gabby also enjoys nibbling on her favorite fresh greens and exploring cozy corners, where she can curl up in her fluffy glory. Her love for pampering and the finer things in life makes her a truly special and cherished companion.',
      age: 6,
      gender: 'Female',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 19,
      name: 'Toto',
      type: 'Rabbit',
      breed: 'Flemish giant',
      imageUrl: 'assets/images/zajcinja/FlemishGiant1.jpg',
      description: 'Toto is a magnificent male Flemish Giant with a gentle and easygoing personality that matches his impressive size. Despite his large stature, Toto is incredibly affectionate and loves spending time with his family. One of his favorite activities is lounging in spacious areas where he can stretch out comfortably, enjoying the relaxation that comes with his laid-back nature.Toto also loves to explore his surroundings, often slowly wandering around and investigating new things with a calm curiosity. He enjoys munching on his favorite leafy greens and fresh vegetables, savoring every bite. Toto is especially fond of gentle pats and head scratches, always leaning in for more attention. His combination of gentle playfulness and affectionate nature makes Toto a beloved and endearing companion, bringing both warmth and comfort to those around him.',
      age: 12,
      gender: 'Male',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 20,
      name: 'Marshmallow',
      type: 'Rabbit',
      breed: 'Lionhead',
      imageUrl: 'assets/images/zajcinja/Lionhead1.jpg',
      description: 'Marshmallow is a sweet and affectionate female rabbit with a soft, fluffy coat as white as her namesake. She loves to snuggle up in cozy spots, often curling into a little ball of fluff where she feels safe and comfortable. Marshmallow has a gentle and calm nature, making her especially fond of cuddles and gentle petting sessions with her family.One of her favorite activities is nibbling on her favorite treats, like fresh carrots and leafy greens, which she enjoys with a quiet contentment. Marshmallow also loves exploring new spaces, especially if they offer soft, comfy places to relax. Her love for comfort and closeness makes Marshmallow a delightful and cherished companion, always bringing a sense of warmth and tenderness to her home.',
      age: 4,
      gender: 'Female',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 21,
      name: 'Trapper',
      type: 'Rabbit',
      breed: 'holandlop',
      imageUrl: 'assets/images/zajcinja/Lionhead2.jpg',
      description: 'Trapper is a charming male Holland Lop with an adventurous spirit and a playful personality. His soft, velvety fur and signature lop ears give him an irresistibly adorable appearance. Trapper is curious by nature, always eager to explore his surroundings and discover new things. He loves to hop around with energy and enthusiasm, turning even the simplest activities into an exciting adventure.Despite his playful side, Trapper also has a sweet and affectionate demeanor. He enjoys spending time with his family, whether it’s engaging in interactive play or snuggling up for some quiet time. His lively spirit and loving nature make Trapper a delightful and cherished companion, always ready to bring joy and fun to his home.',
      age: 3,
      gender: 'Male',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 22,
      name: 'Bonnie',
      type: 'Rabbit',
      breed: 'Netherland dwarf',
      imageUrl: 'assets/images/zajcinja/NetherlandDwarf1.jpg',
      description: 'Bonnie is a calm and gentle rabbit with a soothing presence that makes her a beloved companion. Her soft fur and relaxed demeanor create a sense of tranquility wherever she goes. Bonnie loves finding quiet, cozy spots where she can unwind and enjoy some peaceful alone time. She has a particular fondness for gentle petting and soft strokes, often leaning into the affection with a contented sigh.Bonnie also enjoys munching on her favorite treats, like fresh greens and hay, savoring each bite with calm delight. While she appreciates the simple pleasures of life, she also loves spending time with her family, offering her quiet companionship and warm cuddles. Bonnie’s serene nature and love for comfort make her a cherished and soothing presence in any home.',
      age: 5,
      gender: 'Female',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 23,
      name: 'Woody',
      type: 'Rabbit',
      breed: 'Netherland dwarf',
      imageUrl: 'assets/images/zajcinja/NetherlandDwarf2.jpg',
      description: 'Woody is a lively and playful rabbit with a boundless enthusiasm for fun. His soft fur and bright eyes perfectly match his energetic personality. Woody’s favorite pastime is playing with his ball, which he loves to nudge, chase, and toss around with joy. Whether he’s hopping after his ball or rolling it around with his nose, Woody’s playful antics are always a delight to watch.Despite his active nature, Woody is also affectionate and enjoys bonding with his family, especially during playtime. His love for interactive games and his cheerful spirit make Woody a fun and engaging companion, bringing endless joy and entertainment to those around him.',
      age: 6,
      gender: 'Male',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 24,
      name: 'Thumper',
      type: 'Rabbit',
      breed: 'rex',
      imageUrl: 'assets/images/zajcinja/rex1.jpg',
      description: 'Thumper is a big, handsome Rex rabbit with a sleek and velvety coat that makes him stand out. His strong build and powerful legs are perfect for his favorite activity—running! Thumper loves to dash around with incredible speed, whether he’s in the yard or exploring his surroundings. His playful energy is contagious, and he often turns his runs into fun, lively games. Despite his active nature, Thumper is also gentle and enjoys spending time with his family when he\'s not busy racing around. His love for running and his affectionate personality make Thumper a delightful and dynamic companion.',
      age: 10,
      gender: 'Male',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 25,
      name: 'Cookie',
      type: 'Rabbit',
      breed: 'rex',
      imageUrl: 'assets/images/zajcinja/rex2.jpg',
      description: 'Cookie is a beautiful female Rex rabbit with a soft, velvety coat that feels as luxurious as it looks. Her fur, often a rich and warm color, gives her an irresistibly plush appearance. Cookie is gentle and affectionate, with a calm demeanor that makes her a comforting presence in any home.She enjoys exploring her surroundings at her own pace, often taking time to investigate new areas with quiet curiosity. Cookie loves to snuggle up in cozy spots, relishing the comfort of soft bedding. Her sweet nature and love for gentle interactions make Cookie a cherished and soothing companion, bringing warmth and joy to those around her.',
      age: 11,
      gender: 'Female',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 26,
      name: 'Brownie',
      type: 'Rabbit',
      breed: 'holandlop',
      imageUrl: 'assets/images/zajcinja/holandlopqq.jpg',
      description: 'Brownie is a small and adorable female rabbit with a sweet and gentle nature. Her soft, warm-colored fur perfectly matches her cozy and calm personality. Brownie’s favorite activity is sleeping, and she can often be found nestled in her favorite cozy spots, drifting off into peaceful naps. Her relaxed demeanor and love for rest make her the perfect companion for quiet moments. Brownie’s endearing habit of curling up and dozing off brings a sense of tranquility to her home, making her a beloved and comforting presence.',
      age: 2,
      gender: 'Female',
      location: 'San Francisco',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 28,
      name: 'Oliver',
      type: 'Cat',
      breed: 'Persian',
      imageUrl: 'assets/images/macinja/Persian2.jpg',
      description: 'Oliver is a regal Persian cat with a luxurious, long coat and an elegant demeanor. His fluffy fur, often in shades of cream, white, or grey, gives him a soft and cloud-like appearance, making him irresistibly cuddly. Oliver’s expressive, round eyes—typically a deep amber or blue—reflect his gentle and affectionate nature. He has a calm and laid-back personality, preferring quiet moments of relaxation to energetic play. Oliver enjoys being pampered and is often found lounging in the coziest spots around the house, whether it’s a plush cushion or a warm sunbeam. Despite his love for comfort, Oliver is a deeply loyal and loving companion, always by your side, offering gentle purrs and soft nudges. His combination of refined elegance and affectionate nature makes Oliver a truly special and cherished member of the family.',
      age: 4,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 29,
      name: 'Oscar',
      type: 'Cat',
      breed: 'Persian',
      imageUrl: 'assets/images/macinja/oldpersian.jpg',
      description: 'Oscar is a distinguished 12-year-old Persian cat with a beautiful grey coat that exudes timeless elegance. His long, silky fur has grown even more luxurious with age, giving him a regal appearance. Oscar’s eyes, deep and wise, reflect the years of companionship and love he has shared with his family. Despite his mature age, he still has moments of playfulness, though he mostly prefers to spend his days in quiet relaxation, enjoying the comfort of his favorite spots around the house. Oscar is a calm and gentle soul, offering a soothing presence and a deep bond with those he loves. His years of experience have made him a wise and affectionate companion, cherished for his loyalty and the comfort he brings to his home.',
      age: 12,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 30,
      name: 'Sophie',
      type: 'Cat',
      breed: 'Siamese',
      imageUrl: 'assets/images/macinja/Siamese2.jpg',
      description: 'Sophie is a lively and opinionated Siamese cat with a striking appearance and a personality to match. Her bright blue eyes shine with intelligence, always alert and curious about her surroundings. Sophie is full of energy and loves to explore, making every corner of the house her playground. She’s quick to learn new things, often surprising her family with her clever antics. Despite her regal, elegant looks, Sophie is far from aloof—she’s playful and affectionate, often seeking out human companionship for a game or a cozy cuddle. Her love for interaction and her energetic spirit make Sophie a fun and engaging companion, always ready to brighten your day with her charm and cuddles.',
      age: 9,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 31,
      name: 'Loki',
      type: 'Cat',
      breed: 'Persian',
      imageUrl: 'assets/images/macinja/Persian1.jpg',
      description: 'Loki is a stunning Persian cat with a pristine, clear coat that gleams in the light, giving him an almost ethereal appearance. His long, silky fur is pure and soft, making him look like a little cloud drifting through the house. Loki’s most captivating feature is his striking blue eyes, which stand out vividly against his pale coat. These eyes are full of mischief and intelligence, reflecting his playful and curious nature. Despite his elegant appearance, Loki has a fun-loving side, often getting into playful antics that keep everyone entertained. He’s also affectionate, enjoying moments of quiet cuddles and soft purrs. Loki’s combination of striking beauty and spirited personality makes him a captivating and beloved companion, always adding a touch of magic to any home.',
      age: 10,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },

    {
      id: 33,
      name: 'Ruby',
      type: 'Cat',
      breed: 'Ragdoll',
      imageUrl: 'assets/images/macinja/ragdoll2.jpg',
      description: 'Ruby is a sweet and affectionate cat with a particular love for fish. Her eyes light up at the mere scent of her favorite treat, and she’s always eager to enjoy a delicious fishy snack. Ruby’s playful nature shines through when she’s chasing after toys or exploring her surroundings, but nothing excites her more than mealtime, especially when fish is on the menu. Despite her love for food, Ruby is incredibly loving and enjoys curling up with her family after a satisfying meal. Her gentle purrs and affectionate nuzzles make her a cherished companion, and her fondness for fish adds a bit of fun to her already delightful personality.',
      age: 8,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 34,
      name: 'Midnight',
      type: 'Cat',
      breed: 'Tonkinese',
      imageUrl: 'assets/images/macinja/Tonkinese.jpg',
      description: 'Midnight is a rare and enchanting Tonkinese cat with a sleek, elegant coat that perfectly matches her name. Though she may not be the most talkative, Midnight has a playful and lively personality that makes her a joy to be around. She loves engaging in games and activities, making her an ideal companion for families with kids. Midnight\'s gentle and easygoing nature allows her to adapt well to different environments, and she thrives in the company of those who appreciate her playful spirit. Her deep connection with her family, combined with her love for fun and play, makes Midnight a cherished and irreplaceable member of any household.',
      age: 7,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 35,
      name: 'Alice',
      type: 'Cat',
      breed: 'Turkish van',
      imageUrl: 'assets/images/macinja/Turkish Van.jpg',
      description: '\n' +
        'Alice is a stunning Turkish Van with a beautiful, soft white coat accented by patches of color, often on her head and tail, giving her a unique and elegant appearance. Her expressive eyes, typically a striking shade of blue or amber, reflect her intelligent and curious nature. Alice is known for her love of water, a trait that sets Turkish Vans apart, and she’s often found playfully splashing around or showing a keen interest in running water. Despite her adventurous side, Alice is also affectionate and loves spending time with her family, enjoying a balance of playtime and cuddles. Her graceful yet playful demeanor makes Alice a captivating and beloved companion, always bringing a sense of joy and elegance to her home.',
      age: 13,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 36,
      name: 'Mia',
      type: 'Cat',
      breed: 'Exotic Shorthair',
      imageUrl: 'assets/images/macinja/Exotic Shorthair.jpg',
      description: 'Mia is a delightful and chubby cat with a lovable and laid-back personality. Her round, soft body and plush fur make her incredibly cuddly and hard to resist. Mia enjoys lounging in sunny spots around the house, where she can relax and bask in warmth. Despite her larger size, she has a gentle and affectionate nature, always seeking out attention and snuggles from her family. Mia’s playful moments are often marked by a charming wobble, and she has a knack for making even the simplest activities look endearing. Her easygoing temperament and loving disposition make Mia a cherished companion, bringing comfort and joy to everyone around her.',
      age: 4,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 37,
      name: 'Kitty',
      type: 'Cat',
      breed: 'Exotic Shorthair',
      imageUrl: 'assets/images/macinja/Exotic Shorthair1.jpg',
      description: 'Kitty is a content and relaxed cat with a deep love for lounging and napping. Her favorite pastime is finding cozy spots around the house where she can curl up and drift off to sleep. Whether it’s a sunny windowsill, a soft blanket, or a warm lap, Kitty is always on the lookout for the perfect place to rest. Her calm and easygoing nature makes her an ideal companion for those who appreciate a quiet and comforting presence. When she’s not napping, Kitty enjoys gentle petting and the occasional stretch, always ready to return to her beloved rest time. Her serene demeanor and affection make Kitty a soothing and cherished member of the family.',
      age: 6,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 38,
      name: 'Shadow',
      type: 'Cat',
      breed: 'Russian Blue',
      imageUrl: 'assets/images/macinja/Russian Blue.jpg',
      description: 'Shadow is an elegant and distinguished cat with a luxurious silvery-blue coat and striking emerald-green eyes. Known for his gentle and reserved nature, he may initially be shy but becomes affectionate and loyal once he feels secure. Shadow has a refined demeanor and intelligence that make him a sophisticated and cherished companion. He delights in both serene moments of companionship and interactive play, bringing a touch of grace and charm to every interaction. His calm presence and endearing qualities make him not only a beautiful pet but also a beloved member of the family.',
      age: 10,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 39,
      name: 'Zeus',
      type: 'Dog',
      breed: 'Boxer',
      imageUrl: 'assets/images/kucinja/Boxer.jpg',
      description: 'Zeus is a powerful and spirited Boxer with an impressive presence and a heart full of energy. His strong, muscular build and confident stance make him a striking companion, while his playful and affectionate nature reveals his softer side. Zeus loves to engage in vigorous play, whether it’s a game of fetch or a romp in the yard, and his boundless enthusiasm is infectious. Despite his robust exterior, Zeus is incredibly gentle with his family and is known for his loving and protective nature. His loyalty and unwavering devotion make him a steadfast friend, always ready to offer companionship and a playful nudge. Zeus’s combination of strength and affection makes him a beloved and dynamic member of any family.',
      age: 12,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 40,
      name: 'Coco',
      type: 'Dog',
      breed: 'Rottweiler',
      imageUrl: 'assets/images/kucinja/Rottweiler.jpg',
      description: 'Coco is a robust and loyal Rottweiler with a commanding presence and a heart full of love. His strong, muscular build and confident demeanor are complemented by a gentle and affectionate nature. Coco is protective of his family, always alert and ready to stand guard, yet he’s incredibly loving and enjoys being close to those he cares about. He thrives on physical activity, whether it’s a vigorous game of fetch or a long, brisk walk. Coco’s expressive eyes and friendly disposition make him a cherished companion, and his unwavering loyalty ensures he is a steadfast and reliable friend, always eager to offer both protection and affection.',
      age: 9,
      gender: 'Male',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 41,
      name: 'Bella',
      type: 'Dog',
      breed: 'Beagle',
      imageUrl: 'assets/images/kucinja/Beagle.jpg',
      description: 'Bella is a calm and gentle dog with a serene and soothing presence. She has a quiet grace that draws people to her, and her affectionate nature makes her a comforting companion. Bella enjoys peaceful moments, whether it’s lounging in a sunny spot or quietly sitting by your side. She’s incredibly patient and understanding, often offering a soft nuzzle or a warm snuggle when you need it most. Bella’s steady temperament and loving heart make her an ideal friend for those who appreciate tranquility and companionship. Her calm demeanor brings a sense of peace to any home, making her a beloved and cherished member of the family',
      age: 2,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    },
    {
      id: 42,
      name: 'Nala',
      type: 'Dog',
      breed: 'Maltese',
      imageUrl: 'assets/images/kucinja/Maltese.jpg',
      description: 'Nala is a sweet and loving dog with a heart full of affection and warmth. Her gentle eyes and soft, playful nature make her an instant favorite with everyone she meets. Nala loves to be around her family, always eager to shower them with cuddles and kisses. She has a playful side, enjoying games of fetch and chasing after toys, but she’s just as happy curling up beside you for a cozy nap. Nala’s sweetness shines through in everything she does, from the way she nuzzles your hand to the joyful wag of her tail when she sees you. Her kind and caring nature makes Nala a cherished and beloved companion, always ready to bring happiness and love into your life.',
      age: 3,
      gender: 'Female',
      location: 'New York',
      vaccinationStatus: 'Up to date'
    }



  ];

  constructor() { }

  getPets(): Observable<PetDetails[]> {
    return of(this.pets);
  }

  // Додадете го ова
  getPetById(id: number): Observable<PetDetails | undefined> {
    const pet = this.pets.find(p => p.id === id);
    return of(pet);
  }
}

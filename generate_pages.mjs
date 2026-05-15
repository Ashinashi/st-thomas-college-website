import fs from 'fs';
import path from 'path';

const pages = [
  { file: 'Staff.tsx', name: 'Staff' },
  { file: 'PTA.tsx', name: 'PTA' },
  { file: 'Alumni.tsx', name: 'Alumni' },
  { file: 'Career.tsx', name: 'Career@STC' },
  { file: 'ClubsAndCommittees.tsx', name: 'Clubs and Committees' },
  { file: 'Clubs.tsx', name: 'Clubs' },
  { file: 'NSS.tsx', name: 'NSS' },
  { file: 'SAE_IEEE.tsx', name: 'SAE.IEEE' },
  { file: 'Committees.tsx', name: 'Committees@STC' },
  { file: 'LiteratureClub.tsx', name: 'Literature Club' },
  { file: 'DanceClub.tsx', name: 'Dance Club' },
  { file: 'MusicClub.tsx', name: 'Music Club' },
  { file: 'CatalystClub.tsx', name: 'Catalyst Club' },
  { file: 'MagazineClub.tsx', name: 'Magazine Club' },
];

const dir = path.join(process.cwd(), 'src', 'pages', 'more');

if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

pages.forEach(p => {
  const content = `import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ${p.file.replace('.tsx', '')} = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pt-24">
      <Header />
      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow">
        <h1 className="text-4xl font-bold text-navy mb-6">${p.name}</h1>
        <p className="text-slate-600">Content for ${p.name} will be updated soon.</p>
      </div>
      <Footer />
    </div>
  );
};

export default ${p.file.replace('.tsx', '')};
`;
  fs.writeFileSync(path.join(dir, p.file), content);
});

console.log('Pages generated successfully.');

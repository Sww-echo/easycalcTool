'use client';

import { useState } from 'react';
import Card from '@/components/ui/minimal/Card';
import Input from '@/components/ui/minimal/Input';
import Button from '@/components/ui/minimal/Button';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Link from 'next/link';

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState<string>('');
  const [targetDate, setTargetDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [result, setResult] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
    totalWeeks: number;
    nextBirthday: number;
    zodiac: string;
    constellation: string;
  } | null>(null);

  const getZodiac = (year: number) => {
    // Standard Chinese Zodiac array
    const zodiacs = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
    // 1900 was Year of the Rat. (1900-1900)%12 = 0 -> Rat.
    // (year - 4) % 12 works for 1900+ but let's stick to standard math.
    // Actually (year - 4) % 12 is correct because 4 AD was Rat year.
    // However, usually it's calculated relative to a known year. 
    // 2020 was Rat. (2020-4)%12 = 2016%12 = 0. Correct.
    const cnZodiacs = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
    return cnZodiacs[(year - 4) % 12];
  };

  const getConstellation = (month: number, day: number) => {
    const constellations = [
      { name: 'Capricorn', cnName: '摩羯座', start: [1, 1], end: [1, 19] },
      { name: 'Aquarius', cnName: '水瓶座', start: [1, 20], end: [2, 18] },
      { name: 'Pisces', cnName: '双鱼座', start: [2, 19], end: [3, 20] },
      { name: 'Aries', cnName: '白羊座', start: [3, 21], end: [4, 19] },
      { name: 'Taurus', cnName: '金牛座', start: [4, 20], end: [5, 20] },
      { name: 'Gemini', cnName: '双子座', start: [5, 21], end: [6, 21] },
      { name: 'Cancer', cnName: '巨蟹座', start: [6, 22], end: [7, 22] },
      { name: 'Leo', cnName: '狮子座', start: [7, 23], end: [8, 22] },
      { name: 'Virgo', cnName: '处女座', start: [8, 23], end: [9, 22] },
      { name: 'Libra', cnName: '天秤座', start: [9, 23], end: [10, 23] },
      { name: 'Scorpio', cnName: '天蝎座', start: [10, 24], end: [11, 22] },
      { name: 'Sagittarius', cnName: '射手座', start: [11, 23], end: [12, 21] },
      { name: 'Capricorn', cnName: '摩羯座', start: [12, 22], end: [12, 31] },
    ];

    for (const c of constellations) {
      const [startMonth, startDay] = c.start;
      const [endMonth, endDay] = c.end;

      if ((month === startMonth && day >= startDay) || (month === endMonth && day <= endDay)) {
        return c.cnName; // Keeping Chinese names as in original but could be English
      }
    }
    return '摩羯座';
  };

  const calculate = () => {
    if (!birthDate) return;

    const birth = new Date(birthDate);
    const target = new Date(targetDate);

    if (birth > target) {
      // In minimal UI we might want to show error state, but alert is ok for now or simple return
      return;
    }

    // Calculate age
    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Total days
    const diffTime = Math.abs(target.getTime() - birth.getTime());
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);

    // Next birthday
    let nextBirthdayDate = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    
    // If today is birthday
    if (birth.getDate() === target.getDate() && birth.getMonth() === target.getMonth()) {
        nextBirthdayDate = new Date(target.getFullYear(), birth.getMonth(), birth.getDate()); 
    } else if (nextBirthdayDate < target) {
         nextBirthdayDate = new Date(target.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }

    const daysToNextBirthday = Math.ceil((nextBirthdayDate.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));

    setResult({
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      nextBirthday: daysToNextBirthday === 365 || daysToNextBirthday === 366 ? 0 : daysToNextBirthday,
      zodiac: getZodiac(birth.getFullYear()),
      constellation: getConstellation(birth.getMonth() + 1, birth.getDate()),
    });
  };

  return (
    <PageLayout maxWidth="wide">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left border-b border-gray-100 pb-10">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-2 text-xs font-medium uppercase tracking-wider">
            <Link href="/life" className="text-text-muted hover:text-text-main transition-colors">Life</Link>
            <span className="text-gray-300">/</span>
            <span className="text-text-main">Age Calculator</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-text-main">Chronological Age</h1>
          <p className="text-text-muted text-lg font-light max-w-2xl leading-relaxed mx-auto md:mx-0">
            Calculate your precise age in years, months, and days. Discover your zodiac sign and days until your next birthday.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Input Section */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text-main mb-2">
                  Date of Birth
                </label>
                <Input
                  type="date"
                  className="w-full text-lg font-light"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-main mb-2">
                  Target Date (Default: Today)
                </label>
                <Input
                  type="date"
                  className="w-full text-lg font-light"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                />
              </div>

              <div className="pt-4">
                 <Button onClick={calculate} className="w-full">
                    Calculate Age
                 </Button>
              </div>
            </div>

            {/* Knowledge Card */}
            <div className="rounded-lg p-4 bg-gray-50 border border-gray-100 flex items-start gap-3">
              <span className="material-symbols-outlined text-gray-400 text-[20px] mt-0.5">lightbulb</span>
                <p className="text-sm text-text-muted leading-relaxed">
                    <span className="font-semibold text-text-main">Did you know?</span> In East Asian age reckoning, a newborn baby is considered one year old at birth. This calculator uses the international standard age system.
                </p>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <Card className="flex flex-col justify-between min-h-[300px] bg-white rounded-xl border border-border-subtle p-8 shadow-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-4">You have been alive for</p>
                  
                   {result ? (
                        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                             <div className="flex items-baseline gap-1">
                                <span className="text-6xl font-light tracking-tighter text-text-main">{result.years}</span>
                                <span className="text-lg text-text-muted font-medium">years</span>
                             </div>
                             <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-light tracking-tighter text-text-main">{result.months}</span>
                                <span className="text-sm text-text-muted font-medium">months</span>
                             </div>
                              <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-light tracking-tighter text-text-main">{result.days}</span>
                                <span className="text-sm text-text-muted font-medium">days</span>
                             </div>
                        </div>
                   ) : (
                       <div className="flex items-baseline gap-1">
                        <span className="text-6xl font-light tracking-tighter text-gray-200">--</span>
                       </div>
                   )}
                </div>

                <div className="border-t border-gray-100 pt-8 mt-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
                     <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Total Days</p>
                        <p className="text-xl font-medium text-text-main">{result ? result.totalDays.toLocaleString() : '-'}</p>
                    </div>
                     <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Total Weeks</p>
                        <p className="text-xl font-medium text-text-main">{result ? result.totalWeeks.toLocaleString() : '-'}</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Zodiac</p>
                        <p className="text-xl font-medium text-text-main">{result ? result.zodiac : '-'}</p>
                    </div>
                     <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Constellation</p>
                        <p className="text-xl font-medium text-text-main">{result ? result.constellation : '-'}</p>
                    </div>
                </div>

                {result && (
                     <div className="border-t border-gray-100 pt-6 mt-6">
                        <div className="flex items-center gap-2">
                             <span className="material-symbols-outlined text-rose-400">cake</span>
                             <p className="text-sm text-text-main">
                                 Your next birthday is in <span className="font-semibold">{result.nextBirthday}</span> days.
                             </p>
                        </div>
                    </div>
                )}
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

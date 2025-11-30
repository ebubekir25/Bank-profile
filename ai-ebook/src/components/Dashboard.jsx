import React, { useEffect } from 'react';
import { useBook } from '../context/BookContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const { analytics, quizScores, unitScore } = useBook();

  // Prepare data for charts
  const pageTimeData = Object.entries(analytics.pageTimes).map(([pageId, time]) => ({
    name: `Sayfa ${parseInt(pageId) + 1}`,
    süre: Math.round(time)
  }));

  const quizData = Object.entries(quizScores).map(([qid, data]) => ({
    name: qid,
    durum: data.correct ? 1 : 0,
    deneme: data.attempts
  }));

  const correctCount = Object.values(quizScores).filter(s => s.correct).length;
  const totalQuestions = Object.keys(quizScores).length || 1;
  const successRate = Math.round((correctCount / totalQuestions) * 100);

  const pieData = [
    { name: 'Doğru', value: correctCount },
    { name: 'Yanlış/Eksik', value: totalQuestions - correctCount }
  ];
  const COLORS = ['#22c55e', '#ef4444'];

  return (
    <div className="dashboard">
        <h3>Öğrenme Analitikleri</h3>

        <div className="dashboard-grid">
            <div className="stat-card">
                <h4>Toplam Etkileşim</h4>
                <p style={{fontSize: '2rem', fontWeight: 'bold'}}>{analytics.interactions}</p>
            </div>
            <div className="stat-card">
                <h4>Başarı Oranı</h4>
                <p style={{fontSize: '2rem', fontWeight: 'bold', color: successRate > 70 ? '#22c55e' : '#eab308'}}>
                    %{successRate}
                </p>
            </div>
            <div className="stat-card">
                <h4>Öz Değerlendirme</h4>
                <p style={{fontSize: '2rem', fontWeight: 'bold'}}>
                    {unitScore ? `${unitScore}/5` : '-'}
                </p>
            </div>
        </div>

        <div style={{marginTop: '30px', height: '300px'}}>
            <h4>Sayfa Okuma Süreleri (Saniye)</h4>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pageTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="süre" fill="#2563eb" />
                </BarChart>
            </ResponsiveContainer>
        </div>

        <div style={{marginTop: '30px', display: 'flex', gap: '20px', flexWrap: 'wrap'}}>
            <div style={{flex: 1, minWidth: '300px', height: '300px'}}>
                 <h4>Soru Başarısı</h4>
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                            {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div style={{marginTop: '20px'}}>
            <h4>Kullanıcı Geri Bildirimi</h4>
            <textarea style={{width: '100%', height: '80px', padding: '10px'}} placeholder="Deneyiminizi buraya yazın..."></textarea>
            <button style={{marginTop: '10px'}}>Gönder</button>
        </div>
    </div>
  );
};

export default Dashboard;

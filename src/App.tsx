import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter, useHistory } from 'react-router-dom';
import styled from '@emotion/styled';
import { ArrowBack } from '@mui/icons-material';
import { Button, IconButton, Theme, Typography } from '@mui/material';
import { i18n } from 'i18next';
import { IPhoneSettings } from '@npwd/types';
import fetchNui from './utils/fetchNui';

interface RankRow {
  citizenid: string;
  kills: number;
  deaths: number;
  assists: number;
  headshots: number;
  accuracy?: number;
}

interface FitnessRow {
  run: number;
  drive: number;
  shoot: number;
  swim: number;
  lung: number;
  runMeters: number;
  driveMeters: number;
  shootHits: number;
  swimMeters: number;
  diveSeconds: number;
}

interface ServerPromiseResp<T> {
  status: 'ok' | 'error';
  data?: T;
}

interface AppProps {
  theme: Theme;
  i18n: i18n;
  settings: IPhoneSettings;
}

const Container = styled.div<{ isDarkMode: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 100vh;
  max-height: 100%;
  background: ${({ isDarkMode }) => (isDarkMode ? '#121212' : '#fafafa')};
  color: ${({ isDarkMode }) => (isDarkMode ? '#f5f5f5' : '#111')};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.75rem 0.85rem 0.35rem;
`;

const Tabs = styled.div`
  display: flex;
  gap: 0.5rem;
  padding: 0 0.85rem 0.35rem;
`;

const Body = styled.div`
  flex: 1;
  overflow: auto;
  padding: 0.5rem 0.85rem 1rem;
`;

const Card = styled.div<{ isDarkMode: boolean }>`
  border-radius: 12px;
  padding: 0.75rem;
  margin-bottom: 0.65rem;
  background: ${({ isDarkMode }) => (isDarkMode ? '#1e1e1e' : '#fff')};
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
`;

const mockBoard: RankRow[] = [
  { citizenid: '1001', kills: 12, deaths: 4, assists: 3, headshots: 5, accuracy: 41.2 },
  { citizenid: '1002', kills: 9, deaths: 6, assists: 2, headshots: 2, accuracy: 33.0 },
];

const mockSelf: RankRow = {
  citizenid: '1001',
  kills: 12,
  deaths: 4,
  assists: 3,
  headshots: 5,
  accuracy: 41.2,
};

const mockFitness: FitnessRow = {
  run: 25,
  drive: 29,
  shoot: 33,
  swim: 25,
  lung: 16,
  runMeters: 240,
  driveMeters: 1200,
  shootHits: 8,
  swimMeters: 12,
  diveSeconds: 20,
};

const StatList = ({ row }: { row: RankRow }) => (
  <>
    <Typography variant="body2">{`Kills: ${row.kills}`}</Typography>
    <Typography variant="body2">{`Tode: ${row.deaths}`}</Typography>
    <Typography variant="body2">{`Assists: ${row.assists}`}</Typography>
    <Typography variant="body2">{`Kopfschüsse: ${row.headshots}`}</Typography>
    <Typography variant="body2">{`Trefferquote: ${row.accuracy ?? 0}%`}</Typography>
  </>
);

const App = (props: AppProps) => {
  const history = useHistory();
  const isDarkMode = props.theme.palette.mode === 'dark';
  const [tab, setTab] = useState<'fitness' | 'hotzones'>('fitness');
  const [board, setBoard] = useState<RankRow[]>([]);
  const [selfStats, setSelfStats] = useState<RankRow | null>(null);
  const [fitness, setFitness] = useState<FitnessRow | null>(null);
  const [fitnessError, setFitnessError] = useState(false);
  const [hotzoneError, setHotzoneError] = useState(false);

  useEffect(() => {
    fetchNui<ServerPromiseResp<FitnessRow>>(
      'npwd:stats:getFitness',
      {},
      { status: 'ok', data: mockFitness }
    ).then((resp) => {
      if (resp.status !== 'ok' || !resp.data) {
        setFitnessError(true);
        return;
      }
      setFitness(resp.data);
    });

    fetchNui<ServerPromiseResp<RankRow[]>>(
      'npwd:pvpranks:getLeaderboard',
      {},
      { status: 'ok', data: mockBoard }
    ).then((resp) => {
      if (resp.status !== 'ok' || !resp.data) {
        setHotzoneError(true);
        return;
      }
      setBoard(resp.data);
    });

    fetchNui<ServerPromiseResp<RankRow>>(
      'npwd:pvpranks:getPlayerStats',
      {},
      { status: 'ok', data: mockSelf }
    ).then((resp) => {
      if (resp.status !== 'ok' || !resp.data) {
        setHotzoneError(true);
        return;
      }
      setSelfStats(resp.data);
    });
  }, []);

  return (
    <Container isDarkMode={isDarkMode}>
      <Header>
        <IconButton size="small" onClick={() => history.push('/')} color="inherit">
          <ArrowBack />
        </IconButton>
        <Typography variant="h6">Stats</Typography>
      </Header>
      <Tabs>
        <Button size="small" variant={tab === 'fitness' ? 'contained' : 'text'} onClick={() => setTab('fitness')}>
          Fitness
        </Button>
        <Button size="small" variant={tab === 'hotzones' ? 'contained' : 'text'} onClick={() => setTab('hotzones')}>
          Hotzones Stats
        </Button>
      </Tabs>
      <Body>
        {tab === 'fitness' && (
          fitnessError ? (
            <Typography variant="body2">Werte konnten nicht geladen werden.</Typography>
          ) : !fitness ? null : (
            <Card isDarkMode={isDarkMode}>
              <Typography variant="body2">{`Laufen: ${fitness.run}`}</Typography>
              <Typography variant="body2">{`Fahren: ${fitness.drive}`}</Typography>
              <Typography variant="body2">{`Schießen: ${fitness.shoot}`}</Typography>
              <Typography variant="body2">{`Schwimmen: ${fitness.swim}`}</Typography>
              <Typography variant="body2">{`Lungenvolumen: ${fitness.lung} Sekunden`}</Typography>
              <Typography variant="subtitle2">Tägliche Ziele</Typography>
              <Typography variant="body2">{`Laufen: ${fitness.runMeters} / 1000 m`}</Typography>
              <Typography variant="body2">{`Fahren: ${fitness.driveMeters} / 5000 m`}</Typography>
              <Typography variant="body2">{`Schießen: ${fitness.shootHits} / 40 Treffer`}</Typography>
              <Typography variant="body2">{`Schwimmen: ${fitness.swimMeters} / 50 m`}</Typography>
              <Typography variant="body2">{`Tauchen: ${fitness.diveSeconds} / 60 Sekunden`}</Typography>
            </Card>
          )
        )}
        {tab === 'hotzones' && (
          hotzoneError ? (
            <Typography variant="body2">Werte konnten nicht geladen werden.</Typography>
          ) : (
            <>
              {selfStats && (
                <Card isDarkMode={isDarkMode}>
                  <Typography variant="subtitle2">Deine Werte</Typography>
                  <StatList row={selfStats} />
                </Card>
              )}
              {board.map((row, index) => (
                <Card key={`${row.citizenid}-${index}`} isDarkMode={isDarkMode}>
                  <Typography variant="subtitle2">{`#${index + 1} ${row.citizenid}`}</Typography>
                  <StatList row={row} />
                </Card>
              ))}
            </>
          )
        )}
      </Body>
    </Container>
  );
};

const rootEl = typeof document !== 'undefined' ? document.getElementById('root') : null;
if (rootEl && !(window as any).invokeNative) {
  ReactDOM.render(
    <BrowserRouter>
      <App
        theme={{ palette: { mode: 'dark' } } as Theme}
        i18n={{} as i18n}
        settings={{} as IPhoneSettings}
      />
    </BrowserRouter>,
    rootEl
  );
}

export default App;

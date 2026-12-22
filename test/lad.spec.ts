import axios, { AxiosError, AxiosResponse } from 'axios';
import { Context } from 'telegraf';
import { buildStopMessage } from '../functions/bus-lviv-bot/format/stop-message';
import { logger } from '../functions/bus-lviv-bot/logger';
import { lad } from '../functions/bus-lviv-bot/middleware/lad';
import { Stop } from '../functions/bus-lviv-bot/types/stop';
import { Vehicle } from '../functions/bus-lviv-bot/types/vehicle';

// The real config throws on import when API_URL and BOT_TOKEN are not set.
jest.mock('../functions/bus-lviv-bot/config/config', () => ({ apiUrl: 'https://api.test', token: 'test-token' }));

const MESSAGE_ID = 42;
const INVALID_STOP_ID = 'Будь ласка, введіть коректний номер зупинки (позитивне число).';
const FETCH_FAILED = 'Вибачте, сталася помилка при отриманні інформації про зупинку. Спробуйте пізніше.';

const stop: Stop = {
  code: 35,
  name: 'Саксаганського',
  latitude: 49.834422,
  longitude: 24.034339,
  transfers: [
    {
      id: '2464',
      color: '#0E4F95',
      route: 'А53',
      vehicle_type: Vehicle.BUS,
      shape_id: '20212',
      direction_id: 0,
      end_stop_name: 'Галицьке перехрестя',
      end_stop_eng_name: 'Avtobudivelnykiv',
      end_stop_code: 741,
    },
  ],
};

const httpError = (status: number): AxiosError =>
  new AxiosError('Request failed', undefined, undefined, undefined, { status } as AxiosResponse);

const get = jest.spyOn(axios, 'get');
const logInfo = jest.spyOn(logger, 'info');
const logError = jest.spyOn(logger, 'error');

const send = async (text: string) => {
  const reply = jest.fn().mockResolvedValue(undefined);
  await lad({ message: { message_id: MESSAGE_ID, text }, reply } as unknown as Context);
  return reply;
};

describe('lad', () => {
  beforeEach(() => {
    get.mockReset();
    logInfo.mockReset();
    logError.mockReset();
  });

  // The bot accepts both a plain number and the "/35" link it puts under every stop message.
  it.each(['35', '/35'])('replies to "%s" with the stop message', async text => {
    get.mockResolvedValue({ data: stop });

    const reply = await send(text);

    expect(get).toHaveBeenCalledTimes(1);
    expect(get).toHaveBeenCalledWith('https://api.test/stops/35', { timeout: 5000 });
    expect(reply).toHaveBeenCalledTimes(1);
    expect(reply).toHaveBeenCalledWith(buildStopMessage(stop), { reply_parameters: { message_id: MESSAGE_ID } });
    expect(logError).not.toHaveBeenCalled();
  });

  it.each(['0', '/0', '-5', 'abc', '/'])('asks for a valid number on "%s" without calling the API', async text => {
    const reply = await send(text);

    expect(get).not.toHaveBeenCalled();
    expect(reply).toHaveBeenCalledTimes(1);
    expect(reply).toHaveBeenCalledWith(INVALID_STOP_ID);
  });

  it('says the stop does not exist on a 404 and does not log an error', async () => {
    get.mockRejectedValue(httpError(404));

    const reply = await send('999999');

    expect(reply).toHaveBeenCalledTimes(1);
    expect(reply).toHaveBeenCalledWith(expect.stringContaining('Зупинки з номером 999999 не знайдено'));
    expect(logInfo).toHaveBeenCalledWith('Stop not found', { stopId: 999999 });
    expect(logError).not.toHaveBeenCalled();
  });

  it.each([
    ['a 500 response', httpError(500)],
    ['a timeout', new AxiosError('timeout of 5000ms exceeded', 'ECONNABORTED')],
  ])('apologises and logs the error on %s', async (_label, error) => {
    get.mockRejectedValue(error);

    const reply = await send('35');

    expect(reply).toHaveBeenCalledTimes(1);
    expect(reply).toHaveBeenCalledWith(FETCH_FAILED);
    expect(logError).toHaveBeenCalledWith('Error fetching stop', { stopId: 35, error });
  });
});

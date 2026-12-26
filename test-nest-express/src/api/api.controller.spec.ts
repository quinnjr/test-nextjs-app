import { Test, TestingModule } from '@nestjs/testing';
import { ApiController } from './api.controller';
import { DatabaseService } from '../database/database.service';

describe('ApiController', () => {
  const users = [{ id: 1, firstName: 'Ada', lastName: 'Lovelace' }];
  let controller: ApiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ApiController],
      providers: [
        {
          provide: DatabaseService,
          useValue: { user: { findMany: async () => users } },
        },
      ],
    }).compile();

    controller = module.get<ApiController>(ApiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return the users from the database', async () => {
    await expect(controller.getUsers()).resolves.toEqual(users);
  });
});

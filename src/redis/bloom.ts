/**
 * Supported Commands
 */
export enum RedisBloom {
  BF_EXISTS = 'bf.exists',
  BF_INFO = 'bf.info',
  BF_MEXISTS = 'bf.mexists',
  CF_COUNT = 'cf.count',
  CF_EXISTS = 'cf.exists',
  CF_INFO = 'cf.info',
  CF_MEXISTS = 'cf.mexists',
  CMS_INFO = 'cms.info',
  CMS_QUERY = 'cms.query',
  TOPK_COUNT = 'topk.count',
  TOPK_INFO = 'topk.info',
  TOPK_LIST = 'topk.list',
  TDIGEST_INFO = 'tdigest.info',
  TDIGEST_MAX = 'tdigest.max',
  TDIGEST_MIN = 'tdigest.min',
  TDIGEST_QUANTILE = 'tdigest.quantile',
  TDIGEST_TRIMMED_MEAN = 'tdigest.trimmed_mean',
}

/**
 * Commands List
 */
export const RedisBloomCommands = [
  // TODO
];
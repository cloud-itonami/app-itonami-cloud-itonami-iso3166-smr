import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBidderEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    codiceOperatoreEconomico: {
      displayName: 'CodiceOperatoreEconomico';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incorporatedAt: {
      displayName: 'IncorporatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isNonResident: {
      displayName: 'IsNonResident';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalFormCode: {
      displayName: 'LegalFormCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    smTaxAddressEstablished: {
      displayName: 'SmTaxAddressEstablished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new bidder entity record with Registro delle Società registration and Codice Operatore Economico assignment.
   */
  export interface Params {
    readonly codiceOperatoreEconomico: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isNonResident?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalFormCode: ActionParam.PrimitiveType<'string'>;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly smTaxAddressEstablished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new bidder entity record with Registro delle Società registration and Codice Operatore Economico assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBidderEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBidderEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new bidder entity record with Registro delle Società registration and Codice Operatore Economico assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} codiceOperatoreEconomico
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [incorporatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isNonResident]
 * @param {ActionParam.PrimitiveType<"string">} legalFormCode
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [smTaxAddressEstablished]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBidderEntity extends ActionDefinition<registerBidderEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBidderEntity';
    description: 'Create a new bidder entity record with Registro delle Società registration and Codice Operatore Economico assignment.';
    displayName: 'Register Bidder Entity';
    modifiedEntities: {
      BidderEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBidderEntity.ParamsDefinition;
    rid: 'ri.action.register-bidder-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-bidder-entity';

    signatures: registerBidderEntity.Signatures;
  };
  apiName: 'registerBidderEntity';
  type: 'action';
  unsanitizedApiName: 'register-bidder-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBidderEntity: registerBidderEntity = {
  apiName: 'registerBidderEntity',
  type: 'action',
  unsanitizedApiName: 'register-bidder-entity',
  osdkMetadata: $osdkMetadata,
};

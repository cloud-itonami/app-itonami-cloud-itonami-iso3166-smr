import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dischargeStatutoryObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineAt: {
      displayName: 'DeadlineAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dischargedAt: {
      displayName: 'DischargedAt';
      multiplicity: false;
      nullable: true;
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
    isDischarged: {
      displayName: 'IsDischarged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationType: {
      displayName: 'ObligationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteReference: {
      displayName: 'StatuteReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Mark a statutory obligation as discharged and record the discharge timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dischargedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDischarged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationType: ActionParam.PrimitiveType<'string'>;

    readonly statuteReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a statutory obligation as discharged and record the discharge timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dischargeStatutoryObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dischargeStatutoryObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a statutory obligation as discharged and record the discharge timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deadlineAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dischargedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDischarged]
 * @param {ActionParam.PrimitiveType<"string">} obligationType
 * @param {ActionParam.PrimitiveType<"string">} statuteReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dischargeStatutoryObligation extends ActionDefinition<dischargeStatutoryObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dischargeStatutoryObligation';
    description: 'Mark a statutory obligation as discharged and record the discharge timestamp.';
    displayName: 'Discharge Statutory Obligation';
    modifiedEntities: {
      StatutoryObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: dischargeStatutoryObligation.ParamsDefinition;
    rid: 'ri.action.discharge-statutory-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'discharge-statutory-obligation';

    signatures: dischargeStatutoryObligation.Signatures;
  };
  apiName: 'dischargeStatutoryObligation';
  type: 'action';
  unsanitizedApiName: 'discharge-statutory-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const dischargeStatutoryObligation: dischargeStatutoryObligation = {
  apiName: 'dischargeStatutoryObligation',
  type: 'action',
  unsanitizedApiName: 'discharge-statutory-obligation',
  osdkMetadata: $osdkMetadata,
};
